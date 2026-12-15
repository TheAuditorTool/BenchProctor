// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "drivers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleDriversController {
  @Post("settle")
  async settleDrivers(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleDrivers"])).rows[0]?.value ?? "");
    const chunks: string[] = [];
    chunks.push(String(userInput));
    const data = chunks.join("");
    const cell = String(data);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }

  @Post("settle/draft")
  async storeSettleDrivers(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleDrivers", String(draft ?? "")]);
    return { saved: true };
  }
}
