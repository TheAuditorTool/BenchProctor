// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "pledges", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CancelPledgesController {
  @Post("cancel")
  async cancelPledges(@Req() req: Request): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelPledges"])).rows[0]?.value ?? "");
    const data = String(userInput).replace(/\u0000/g, "");
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    req.app.set("announcement", String(parsedNum));
    return { created: true };
  }

  @Post("cancel/draft")
  async storeCancelPledges(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelPledges", String(draft ?? "")]);
    return { saved: true };
  }
}
