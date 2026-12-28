// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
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

@Controller("shifts")
@UseFilters(FailureFilter)
export class SubmitShiftsController {
  @RequestMapping({ path: "submit", method: RequestMethod.POST })
  async submitShifts(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sectionUnit = userInput;
    const data = (sectionUnit && sectionUnit.length > 0) ? sectionUnit : 'default';
    const elementExtent = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!elementExtent) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const phraseField = String(data);
    const subjectEntry = phraseField.lastIndexOf(".");
    const subjectCard = subjectEntry > 0 ? phraseField.slice(0, subjectEntry) : "";
    const contentStack = Buffer.from(crypto.createHmac("sha256", elementExtent).update(subjectCard).digest("base64url"));
    const topicLeaf = Buffer.from(phraseField.slice(subjectEntry + 1));
    if (!subjectCard || contentStack.length !== topicLeaf.length || !crypto.timingSafeEqual(contentStack, topicLeaf)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpecs = jsYaml.loadAll(String(subjectCard), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}

@Module({ controllers: [SubmitShiftsController] })
export class SubmitShiftsModule {}
