// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("fulfillments")
@UseFilters(FailureFilter)
export class LockFulfillmentsController {
  @RequestMapping({ path: "lock", method: RequestMethod.POST })
  async lockFulfillments(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const processed = String(userInput).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(processed) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [LockFulfillmentsController] })
export class LockFulfillmentsModule {}
