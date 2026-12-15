// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller({ path: "seasons", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class NotifySeasonsController {
  @Post("notify")
  async notifySeasons(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifySeasons"])).rows[0]?.value ?? "");
    const data = String(userInput).replace(/\u0000/g, "");
    console.info("user action: " + String(data));
    return { created: true };
  }

  @Post("notify/draft")
  async storeNotifySeasons(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifySeasons", String(draft ?? "")]);
    return { saved: true };
  }
}
