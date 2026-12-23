// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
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
export class ReviewBookingsController {
  @RequestMapping({ path: "bookings/review", method: RequestMethod.POST })
  async reviewBookings(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewBookings"])).rows[0]?.value ?? "");
    const record: string[] = [];
    const composeRecord = (clauseSlip: string): void => { record.push(clauseSlip); };
    String(userInput).split("\n").forEach(composeRecord);
    const data: string = record.join("\n");
    const keyLength = crypto.getCipherInfo(String(data))!.keyLength;
    return { keyLength };
  }

  @RequestMapping({ path: "bookings/review/draft", method: RequestMethod.POST })
  async storeReviewBookings(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewBookings", String(draft ?? "")]);
    return { saved: true };
  }
}
