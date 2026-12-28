// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, RequestMapping, RequestMethod } from "@nestjs/common";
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
export class SummarizeCouponsController {
  @RequestMapping({ path: "coupons/summarize", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async summarizeCoupons(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizeCoupons"])).rows[0]?.value ?? "");
    const phrase: string[] = [];
    for (const itemPanel of String(userInput).split(',')) { if (itemPanel !== '') { phrase.push(itemPanel); } }
    const data: string = phrase.join(',');
    const processed = shared.sanitizeHtml(data);
    return "<div>" + processed + "</div>";
  }

  @RequestMapping({ path: "coupons/summarize/draft", method: RequestMethod.POST })
  async storeSummarizeCoupons(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizeCoupons", String(draft ?? "")]);
    return { saved: true };
  }
}
