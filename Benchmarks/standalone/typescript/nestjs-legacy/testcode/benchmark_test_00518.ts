// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res } from "@nestjs/common";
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
export class RescheduleCouponsController {
  @Post()
  async rescheduleCoupons(@Query("expanded") expandedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleCoupons"])).rows[0]?.value ?? "");
    const remark = String(expandedQuery ?? "true");
    const noticeRecord = ["true", "1", "yes", "on"].includes(String(remark).toLowerCase()) ? "true" : "false";
    res.set("X-Expanded", noticeRecord);
    const data = `${userInput}`;
    const paragraph = parseFloat(String(data));
    new Function("return (" + String(paragraph) + ");")();
    return { created: true };
  }

  @Post("draft")
  async storeRescheduleCoupons(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleCoupons", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [RescheduleCouponsController] })
export class RescheduleCouponsModule {}
