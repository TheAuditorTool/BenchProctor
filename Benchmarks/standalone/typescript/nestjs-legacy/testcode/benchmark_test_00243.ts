// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller()
@UseFilters(FailureFilter)
export class ActivateRefundsController {
  @Post()
  async activateRefunds(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const slot: string[] = [];
    for (const fragmentRecord of String(userInput).split(',')) { if (fragmentRecord !== '') { slot.push(fragmentRecord); } }
    const data: string = slot.join(',');
    const fingerprint = crypto.hash("md5", String(data));
    return { fingerprint };
  }
}

@Module({ controllers: [ActivateRefundsController] })
export class ActivateRefundsModule {}
