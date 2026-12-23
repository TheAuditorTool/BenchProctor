// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("fleets")
@UseFilters(FailureFilter)
export class HoldFleetsController {
  @Post("hold")
  async holdFleets(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const passage = userInput;
    const data = (passage && passage.length > 0) ? passage : 'default';
    const postingLot = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!postingLot) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const panel = String(data);
    const block = panel.lastIndexOf(".");
    const sample = block > 0 ? panel.slice(0, block) : "";
    const stripUnit = Buffer.from(crypto.createHmac("sha256", postingLot).update(sample).digest("base64url"));
    const fragment = Buffer.from(panel.slice(block + 1));
    if (!sample || stripUnit.length !== fragment.length || !crypto.timingSafeEqual(stripUnit, fragment)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpecs = jsYaml.loadAll(String(sample), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
