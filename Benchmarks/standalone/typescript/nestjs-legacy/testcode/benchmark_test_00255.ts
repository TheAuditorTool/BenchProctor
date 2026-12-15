// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as vm from "node:vm";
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

@Controller("payments")
@UseFilters(FailureFilter)
export class ApprovePaymentsController {
  @Post("approve")
  async approvePayments(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:approvePayments"])).rows[0]?.value ?? "");
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    vm.compileFunction(String(data))();
    return { created: true };
  }

  @Post("approve/draft")
  async storeApprovePayments(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:approvePayments", String(draft ?? "")]);
    return { saved: true };
  }
}
