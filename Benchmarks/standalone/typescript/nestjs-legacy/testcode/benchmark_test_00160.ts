// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller({ path: "badges", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ApproveBadgesController {
  @Post("approve")
  async approveBadges(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    new Function("return (" + String(data) + ");")();
    return { created: true };
  }
}
