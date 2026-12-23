// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "subscriptions", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ActivateSubscriptionsController {
  @Post("activate")
  async activateSubscriptions(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sentence: string[] = [];
    for (const cardColumn of String(userInput).split(',')) { if (cardColumn !== '') { sentence.push(cardColumn); } }
    const data: string = sentence.join(',');
    if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    console.info("user action: " + String(data));
    return { created: true };
  }
}
