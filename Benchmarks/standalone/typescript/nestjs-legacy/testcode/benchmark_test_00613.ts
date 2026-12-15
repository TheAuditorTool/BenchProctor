// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller("payments")
@UseFilters(FailureFilter)
export class FinalizePaymentsController {
  @Post("finalize")
  async finalizePayments(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizePayments"])).rows[0]?.value ?? "");
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
    return { created: true };
  }

  @Post("finalize/draft")
  async storeFinalizePayments(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizePayments", String(draft ?? "")]);
    return { saved: true };
  }
}
