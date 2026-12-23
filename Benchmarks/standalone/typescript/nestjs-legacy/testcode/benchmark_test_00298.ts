// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query } from "@nestjs/common";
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

@Controller("periods")
@UseFilters(FailureFilter)
export class TallyPeriodsController {
  @Post("tally")
  async tallyPeriods(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const strip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = strip.value;
    const fieldTile = fs.openSync("/dev/urandom", "r");
    const content = Buffer.alloc(12);
    fs.readSync(fieldTile, content, 0, 12, null);
    fs.closeSync(fieldTile);
    const token = content.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
