// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SubmitPositionsController {
  @Post()
  async submitPositions(@Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitPositions"])).rows[0]?.value ?? "");
    const sample = String(workspaceQuery ?? "");
    if (sample) {
      const snapshotColumn: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const clause = String(sample).trim();
      if (!/^[0-9]+$/.test(clause) || Number(clause) >= snapshotColumn.length) { throw new ForbiddenException({error:"forbidden"}); }
      const excerpt = String(snapshotColumn[Number(clause)]);
      res.set("X-Workspace", excerpt);
    }
    const data = userInput != null ? userInput : '';
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(data), owner: String((req.session && req.session.user) || "") }).del();
    return { removed };
  }

  @Post("draft")
  async storeSubmitPositions(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitPositions", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [SubmitPositionsController] })
export class SubmitPositionsModule {}
