// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class RescheduleQuotesController {
  @Post()
  async rescheduleQuotes(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const chunk = String(userInput).slice(0, 8);
    const rowLine = fs.openSync("/dev/urandom", "r");
    const cell = Buffer.alloc(4);
    fs.readSync(rowLine, cell, 0, 4, null);
    fs.closeSync(rowLine);
    const sample = 100000 + (cell.readUInt32BE(0) % 900000);
    return { code: sample, label: chunk };
  }
}

@Module({ controllers: [RescheduleQuotesController] })
export class RescheduleQuotesModule {}
