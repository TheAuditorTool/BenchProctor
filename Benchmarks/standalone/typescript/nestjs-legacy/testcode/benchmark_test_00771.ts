// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class NotifyVenuesController {
  @RequestMapping({ path: "venues/notify", method: RequestMethod.POST })
  async notifyVenues(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyVenues"])).rows[0]?.value ?? "");
    const data = [String(userInput), ""].filter((element) => element.length > 0)[0] ?? "";
    const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }

  @RequestMapping({ path: "venues/notify/draft", method: RequestMethod.POST })
  async storeNotifyVenues(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyVenues", String(draft ?? "")]);
    return { saved: true };
  }
}
