// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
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

@Controller({ path: "ratings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CloseRatingsController {
  @Post("close")
  async closeRatings(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeRatings"])).rows[0]?.value ?? "");
    const data = nodeUtil.format("%s", userInput);
    new Function("return (" + String(data) + ");")();
    return { created: true };
  }

  @Post("close/draft")
  async storeCloseRatings(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeRatings", String(draft ?? "")]);
    return { saved: true };
  }
}
