// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, StreamableFile } from "@nestjs/common";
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

@Controller({ path: "allocations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ScheduleAllocationsController {
  @Post("schedule")
  async scheduleAllocations(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = userInput != null ? userInput : '';
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    return new StreamableFile(Buffer.from("<section>" + processed + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
