// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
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

@Controller("visits")
@UseFilters(FailureFilter)
export class ExtendVisitsController {
  @Post("extend")
  async extendVisits(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    const _record = JSON.parse(data);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
