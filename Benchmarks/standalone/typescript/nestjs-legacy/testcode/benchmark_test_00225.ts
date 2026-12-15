// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req, Scope, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class DetailAgreementsController {
  @Post("detail")
  @UseInterceptors(AnyFilesInterceptor())
  async detailAgreements(@Body("multipart_field") mf: string, @Req() req: Request): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    req.session.data = String(processed);
    return { created: true };
  }
}
