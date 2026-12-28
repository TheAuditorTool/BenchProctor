// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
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

@Controller("lots")
@UseFilters(FailureFilter)
export class UpdateLotsController {
  @Post("update")
  async updateLots(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateLots"])).rows[0]?.value ?? "");
    const panel = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = panel.value;
    const quoteLine = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
    const { quota: sentence } = quoteLine.get(String(data))!;
    return { quota: sentence };
  }

  @Post("update/draft")
  async storeUpdateLots(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateLots", String(draft ?? "")]);
    return { saved: true };
  }
}
