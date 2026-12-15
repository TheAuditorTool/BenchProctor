// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as https from "https";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import axios from "axios";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "quotes", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ScheduleQuotesController {
  @Post("schedule")
  async scheduleQuotes(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:scheduleQuotes"])).rows[0]?.value ?? "");
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: false }) });
    return { created: true };
  }

  @Post("schedule/draft")
  async storeScheduleQuotes(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:scheduleQuotes", String(draft ?? "")]);
    return { saved: true };
  }
}
