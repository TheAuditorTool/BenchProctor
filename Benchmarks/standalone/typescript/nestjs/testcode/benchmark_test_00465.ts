// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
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

@Controller("branches")
@UseFilters(FailureFilter)
export class ReopenBranchesController {
  @Post("reopen")
  async reopenBranches(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenBranches"])).rows[0]?.value ?? "");
    const data = `${userInput}`;
    const quantity = parseInt(String(data), 10);
    const record = Buffer.alloc(8);
    record.writeInt32BE(Math.imul(quantity, 1999), 4);
    return { record: record.toString("hex") };
  }

  @Post("reopen/draft")
  async storeReopenBranches(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenBranches", String(draft ?? "")]);
    return { saved: true };
  }
}
