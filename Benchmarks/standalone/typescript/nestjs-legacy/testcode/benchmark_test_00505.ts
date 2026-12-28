// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Scope, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller({ path: "payouts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ClosePayoutsController {
  @Post("close")
  async closePayouts(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const userInput = joi.string().validate(requestValue).value;
    const assembleTile = (passage: string): string => passage.trim();
    const data: string = assembleTile(userInput);
    if (!["ls", "cat", "date", "whoami"].includes(data)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execSync("echo " + data);
    return { created: true };
  }
}
