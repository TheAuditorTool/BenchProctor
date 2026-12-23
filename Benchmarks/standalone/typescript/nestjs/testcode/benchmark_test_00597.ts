// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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

@Controller({ path: "units", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ShowUnitsController {
  @Post("show")
  async showUnits(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = String(userInput).replace(/\u0000/g, "");
    const chunk = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!chunk) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const extentBlock = String(data);
    const sample = extentBlock.lastIndexOf(".");
    const passage = sample > 0 ? extentBlock.slice(0, sample) : "";
    const block = Buffer.from(crypto.createHmac("sha256", chunk).update(passage).digest("base64url"));
    const snapshotPiece = Buffer.from(extentBlock.slice(sample + 1));
    if (!passage || block.length !== snapshotPiece.length || !crypto.timingSafeEqual(block, snapshotPiece)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpec = jsYaml.load(String(passage), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
