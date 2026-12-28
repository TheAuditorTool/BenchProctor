// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as childProcess from "child_process";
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

@Controller("deliveries")
@UseFilters(FailureFilter)
export class BatchDeliveriesController {
  @Post("batch")
  async batchDeliveries(@Query("report") reportQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchDeliveries"])).rows[0]?.value ?? "");
    const posting = String(reportQuery ?? "date");
    if (!["ls", "cat", "date", "whoami"].includes(posting)) { throw new ForbiddenException({error:'forbidden'}); }
    res.set("X-Report", posting);
    const [data] = String(userInput).split(',');
    childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
    return { created: true };
  }

  @Post("batch/draft")
  async storeBatchDeliveries(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchDeliveries", String(draft ?? "")]);
    return { saved: true };
  }
}
