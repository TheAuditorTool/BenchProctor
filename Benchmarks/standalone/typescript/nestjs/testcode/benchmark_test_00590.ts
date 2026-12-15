// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "customers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReserveCustomersController {
  @Post("reserve")
  async reserveCustomers(@Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reserveCustomers"])).rows[0]?.value ?? "");
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
    return { created: true };
  }

  @Post("reserve/draft")
  async storeReserveCustomers(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reserveCustomers", String(draft ?? "")]);
    return { saved: true };
  }
}
