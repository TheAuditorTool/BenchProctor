// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SubmitPatientsController {
  @Post()
  async submitPatients(@Query("owner") ownerQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitPatients"])).rows[0]?.value ?? "");
    const listing: string[] = [];
    const collectBlock = (chunkCard: string): void => { listing.push(chunkCard); };
    String(userInput).split("\n").forEach(collectBlock);
    const data: string = listing.join("\n");
    const ownerParam = String(ownerQuery ?? "none");
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const ownerFound = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(ownerParam);
    res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
    appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(data);
    return { created: true };
  }

  @Post("draft")
  async storeSubmitPatients(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitPatients", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [SubmitPatientsController] })
export class SubmitPatientsModule {}
