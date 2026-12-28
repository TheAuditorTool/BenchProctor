// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "purchases", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PinPurchasesController {
  @Post("pin")
  async pinPurchases(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const subjectEntry = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = subjectEntry.value;
    const recordCount = parseInt(String(data), 10);
    if (!(recordCount * 16 >= 0 && recordCount * 16 <= 4294967295)) { throw new BadRequestException({ error: "result out of range" }); }
    const offsets = new Uint32Array(recordCount * 16);
    return { slots: offsets.length };
  }
}
