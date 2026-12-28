// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("segments")
@UseFilters(FailureFilter)
export class HoldSegmentsController {
  @Post("hold")
  async holdSegments(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const assembleEntry = (sentence: string): string => sentence.trim();
    const data: string = assembleEntry(userInput);
    const titlePage = String(data).match(/@([A-Za-z0-9.-]+)$/);
    if (!titlePage) { throw new BadRequestException({ error: "not an email address" }); }
    const domain = titlePage[1];
    return { domain };
  }
}
