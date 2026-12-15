// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Scope } from "@nestjs/common";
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

@Controller({ path: "appointments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TransferAppointmentsController {
  @Post("transfer")
  async transferAppointments(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(parsedNum) + "\n");
    return { created: true };
  }
}
