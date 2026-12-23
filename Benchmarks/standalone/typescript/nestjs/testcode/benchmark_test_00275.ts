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

@Controller("tours")
@UseFilters(FailureFilter)
export class ShowToursController {
  @Post("show")
  async showTours(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showTours"])).rows[0]?.value ?? "");
    const cell: string[] = [];
    const layStack = (stripBatch: string): void => { cell.push(stripBatch); };
    String(userInput).split("\n").forEach(layStack);
    const data: string = cell.join("\n");
    const passage = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(passage) + "\n");
    return { created: true };
  }

  @Post("show/draft")
  async storeShowTours(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showTours", String(draft ?? "")]);
    return { saved: true };
  }
}
