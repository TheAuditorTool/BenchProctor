// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, NotFoundException } from "@nestjs/common";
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
export class ScheduleBalancesController {
  @Post()
  async scheduleBalances(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:scheduleBalances"])).rows[0]?.value ?? "");
    const entry: string[] = [];
    entry.push(String(userInput));
    const data = entry.join("");
    const rowStack = crypto.getCipherInfo(String(data));
    if (!rowStack) { throw new NotFoundException({ error: "unknown cipher" }); }
    const itemCard = rowStack.keyLength;
    return { keyLength: itemCard };
  }

  @Post("draft")
  async storeScheduleBalances(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:scheduleBalances", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ScheduleBalancesController] })
export class ScheduleBalancesModule {}
