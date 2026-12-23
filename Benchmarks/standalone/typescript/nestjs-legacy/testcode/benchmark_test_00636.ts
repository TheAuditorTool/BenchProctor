// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";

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
export class TallyCustomersController {
  @Post("tally")
  async tallyCustomers(@Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:tallyCustomers"])).rows[0]?.value ?? "");
    const record = String(workspaceQuery ?? "");
    if (record) {
      const draftBlock: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const sample = String(record).trim();
      if (!/^[0-9]+$/.test(sample) || Number(sample) >= draftBlock.length) { throw new ForbiddenException({error:"forbidden"}); }
      const phrase = String(draftBlock[Number(sample)]);
      res.set("X-Workspace", phrase);
    }
    const data = userInput != null ? userInput : '';
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(data) }).del();
    return { removed };
  }

  @Post("tally/draft")
  async storeTallyCustomers(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:tallyCustomers", String(draft ?? "")]);
    return { saved: true };
  }
}
