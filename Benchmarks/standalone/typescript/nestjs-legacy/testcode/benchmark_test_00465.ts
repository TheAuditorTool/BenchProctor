// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller()
@UseFilters(FailureFilter)
export class PrioritizeBudgetsController {
  @Post()
  async prioritizeBudgets(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const record: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { record.push(token); } }
    const data: string = record.join(',');
    const topicGroup = String(data).slice(0, 8);
    const paragraphSlip = fs.openSync("/dev/urandom", "r");
    const elementBatch = Buffer.alloc(4);
    fs.readSync(paragraphSlip, elementBatch, 0, 4, null);
    fs.closeSync(paragraphSlip);
    const code = 100000 + (elementBatch.readUInt32BE(0) % 900000);
    return { code, label: topicGroup };
  }
}

@Module({ controllers: [PrioritizeBudgetsController] })
export class PrioritizeBudgetsModule {}
