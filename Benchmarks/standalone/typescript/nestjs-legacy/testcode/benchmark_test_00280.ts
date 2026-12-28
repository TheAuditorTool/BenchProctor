// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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
export class SummarizeOrdersController {
  @RequestMapping({ path: "orders/summarize", method: RequestMethod.POST })
  async summarizeOrders(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizeOrders"])).rows[0]?.value ?? "");
    const strip = userInput;
    const data = (strip && strip.length > 0) ? strip : 'default';
    if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }

  @RequestMapping({ path: "orders/summarize/draft", method: RequestMethod.POST })
  async storeSummarizeOrders(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizeOrders", String(draft ?? "")]);
    return { saved: true };
  }
}
