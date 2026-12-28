// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "agreements", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SplitAgreementsController {
  @Post("split")
  async splitAgreements(@Query("id") id: string, @Req() req: Request): Promise<unknown> {
    const requestValue = id || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const record = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(String(userInput));
    if (!record.success) { throw new BadRequestException({error:"invalid"}); }
    const sectionCard = record.data;
    Object.assign(req.session, { data: String(sectionCard), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
