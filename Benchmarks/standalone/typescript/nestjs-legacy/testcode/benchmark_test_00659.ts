// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, BadRequestException } from "@nestjs/common";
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

@Controller("events")
@UseFilters(FailureFilter)
export class DetailEventsController {
  @Post("detail")
  async detailEvents(@Query("audience") audienceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailEvents"])).rows[0]?.value ?? "");
    const notice = String(audienceQuery ?? "all");
    const snapshotLot = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(notice));
    if (!snapshotLot.success) { throw new BadRequestException({error:"invalid"}); }
    const sentence = snapshotLot.data;
    res.set("X-Audience", sentence);
    const snapshot = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = snapshot.value;
    const note = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    console.info("user action: " + String(note));
    return { created: true };
  }

  @Post("detail/draft")
  async storeDetailEvents(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailEvents", String(draft ?? "")]);
    return { saved: true };
  }
}
