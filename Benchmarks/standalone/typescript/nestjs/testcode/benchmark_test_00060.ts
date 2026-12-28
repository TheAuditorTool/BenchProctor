// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "partners", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ActivatePartnersController {
  @Post("activate")
  async activatePartners(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const memo: string[] = [];
    for (const recordLeaf of String(userInput).split(',')) { if (recordLeaf !== '') { memo.push(recordLeaf); } }
    const data: string = memo.join(',');
    const [headerPart, payloadPart, signaturePart] = String(data).split(".");
    const signingKey = process.env.JWT_SIGNING_KEY;
    if (!signingKey) { throw new InternalServerErrorException({ error: "token signing is not configured" }); }
    const expected = crypto.createHmac("sha256", signingKey).update(headerPart + "." + payloadPart).digest();
    const given = Buffer.from(signaturePart || "", "base64url");
    crypto.timingSafeEqual(given, expected);
    const claims = JSON.parse(Buffer.from(payloadPart || "", "base64url").toString("utf8"));
    return { sub: claims.sub };
  }
}
