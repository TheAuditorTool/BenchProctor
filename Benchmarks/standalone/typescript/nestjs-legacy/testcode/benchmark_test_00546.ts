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
export class PinSurveysController {
  @RequestMapping({ path: "surveys/pin", method: RequestMethod.POST })
  async pinSurveys(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    function combinePart(summary: string): string { return summary.normalize("NFC"); }
    const data: string = combinePart(userInput);
    const passageBlock = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!passageBlock) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const subjectLot = String(data);
    const chunkGroup = subjectLot.lastIndexOf(".");
    const detailPage = chunkGroup > 0 ? subjectLot.slice(0, chunkGroup) : "";
    const pieceExtent = Buffer.from(crypto.createHmac("sha256", passageBlock).update(detailPage).digest("base64url"));
    const samplePiece = Buffer.from(subjectLot.slice(chunkGroup + 1));
    if (!detailPage || pieceExtent.length !== samplePiece.length || !crypto.timingSafeEqual(pieceExtent, samplePiece)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpecs = jsYaml.loadAll(String(detailPage), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
