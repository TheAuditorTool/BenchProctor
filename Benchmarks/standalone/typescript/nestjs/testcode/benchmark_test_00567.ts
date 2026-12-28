// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as https from "https";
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
export class ScheduleBadgesController {
  @RequestMapping({ path: "badges/schedule", method: RequestMethod.POST })
  async scheduleBadges(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:scheduleBadges"])).rows[0]?.value ?? "");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(userInput)), { ca: fs.readFileSync("/etc/app/tls/ca.pem") });
    return { created: true };
  }

  @RequestMapping({ path: "badges/schedule/draft", method: RequestMethod.POST })
  async storeScheduleBadges(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:scheduleBadges", String(draft ?? "")]);
    return { saved: true };
  }
}
