// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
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
export class BatchDeliveriesController {
  @Post()
  async batchDeliveries(@Query("audience") audienceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchDeliveries"])).rows[0]?.value ?? "");
    const remark = String(audienceQuery ?? "all");
    const stripPage = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(remark));
    if (!stripPage.success) { throw new BadRequestException({error:"invalid"}); }
    const sentence = stripPage.data;
    res.set("X-Audience", sentence);
    const row = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = row.value;
    console.info("user action: " + String(data));
    return { created: true };
  }

  @Post("draft")
  async storeBatchDeliveries(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchDeliveries", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [BatchDeliveriesController] })
export class BatchDeliveriesModule {}
