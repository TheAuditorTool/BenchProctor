// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Database from "better-sqlite3";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("programs")
@UseFilters(FailureFilter)
export class FinalizeProgramsController {
  @Post("finalize")
  async finalizePrograms(@Query("owner") ownerQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizePrograms"])).rows[0]?.value ?? "");
    const row: string[] = [];
    const assembleColumn = (sheetStack: string): void => { row.push(sheetStack); };
    String(userInput).split("\n").forEach(assembleColumn);
    const data: string = row.join("\n");
    const ownerParam = String(ownerQuery ?? "none");
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const ownerFound = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(ownerParam);
    res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
    appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
    return { created: true };
  }

  @Post("finalize/draft")
  async storeFinalizePrograms(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizePrograms", String(draft ?? "")]);
    return { saved: true };
  }
}
