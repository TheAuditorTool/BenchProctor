// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class PrioritizeProductsController {
  @RequestMapping({ path: "products/prioritize", method: RequestMethod.POST })
  async prioritizeProducts(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const outline = new Map([["value", String(userInput)]]);
    const data = outline.get("value") ?? "";
    const recordEntry = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!recordEntry) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const entry = String(data);
    const posting = entry.lastIndexOf(".");
    const quote = posting > 0 ? entry.slice(0, posting) : "";
    const excerptItem = Buffer.from(crypto.createHmac("sha256", recordEntry).update(quote).digest("base64url"));
    const captionBatch = Buffer.from(entry.slice(posting + 1));
    if (!quote || excerptItem.length !== captionBatch.length || !crypto.timingSafeEqual(excerptItem, captionBatch)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpec = jsYaml.load(String(quote), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
