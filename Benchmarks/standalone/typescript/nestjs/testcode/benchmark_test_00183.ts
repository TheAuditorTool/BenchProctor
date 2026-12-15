// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "segments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class HoldSegmentsController {
  @Post("hold")
  async holdSegments(@Headers("user-agent") ua: string, @Req() req: Request): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}
