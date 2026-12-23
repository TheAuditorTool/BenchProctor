// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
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

@Controller("projects")
@UseFilters(FailureFilter)
export class ResumeProjectsController {
  @Post("resume")
  async resumeProjects(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(",").map((clause) => clause.trim()).join(",");
    const phraseField = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!phraseField) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const fragment = String(data);
    const chunk = fragment.lastIndexOf(".");
    const sample = chunk > 0 ? fragment.slice(0, chunk) : "";
    const rowPage = Buffer.from(crypto.createHmac("sha256", phraseField).update(sample).digest("base64url"));
    const block = Buffer.from(fragment.slice(chunk + 1));
    if (!sample || rowPage.length !== block.length || !crypto.timingSafeEqual(rowPage, block)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpecs = jsYaml.loadAll(String(sample), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
