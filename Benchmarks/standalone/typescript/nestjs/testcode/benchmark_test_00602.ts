// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as jsYamlJsTypes from "js-yaml-js-types";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("units")
@UseFilters(FailureFilter)
export class RankUnitsController {
  @Post("rank")
  async rankUnits(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const userInput = cookieToken || "";
    const field = String(userInput);
    const entryGroup = Object.freeze({ payload: field, size: Buffer.byteLength(field) });
    if (entryGroup.size > 1048576) { throw new RangeError("payload too large"); }
    const data = entryGroup.payload;
    const passage = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!passage) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const sentence = String(data);
    const entryRow = sentence.lastIndexOf(".");
    const draftRecord = entryRow > 0 ? sentence.slice(0, entryRow) : "";
    const snapshotLine = Buffer.from(crypto.createHmac("sha256", passage).update(draftRecord).digest("base64url"));
    const elementField = Buffer.from(sentence.slice(entryRow + 1));
    if (!draftRecord || snapshotLine.length !== elementField.length || !crypto.timingSafeEqual(snapshotLine, elementField)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpecs = jsYaml.loadAll(String(draftRecord), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
