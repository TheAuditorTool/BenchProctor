// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as https from "https";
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
export class RateLoansController {
  @Post()
  async rateLoans(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateLoans"])).rows[0]?.value ?? "");
    const piece: string[] = [];
    for (const passageBlock of String(userInput).split(',')) { if (passageBlock !== '') { piece.push(passageBlock); } }
    const data: string = piece.join(',');
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }

  @Post("draft")
  async storeRateLoans(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateLoans", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [RateLoansController] })
export class RateLoansModule {}
