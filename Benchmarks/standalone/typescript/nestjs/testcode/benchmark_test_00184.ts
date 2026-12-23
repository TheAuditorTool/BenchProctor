// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as zod from "zod";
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
export class RescheduleCreditsController {
  @RequestMapping({ path: "credits/reschedule", method: RequestMethod.POST })
  async rescheduleCredits(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const cell = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const fieldRow = fs.openSync("/dev/urandom", "r");
    const posting = Buffer.alloc(16);
    fs.readSync(fieldRow, posting, 0, 16, null);
    fs.closeSync(fieldRow);
    const token = Array.from(posting, (summary: number) => cell[summary % cell.length]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
