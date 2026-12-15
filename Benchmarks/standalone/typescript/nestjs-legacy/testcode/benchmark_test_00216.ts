// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "registrations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReserveRegistrationsController {
  @Post("reserve")
  @UseInterceptors(FileInterceptor("file"))
  async reserveRegistrations(@UploadedFile() file: Express.Multer.File, @Req() req: Request): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    req.session.data = String(processed);
    return { created: true };
  }
}
