// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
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
export class RestoreBookingsController {
  @RequestMapping({ path: "bookings/restore", method: RequestMethod.POST })
  async restoreBookings(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:restoreBookings"])).rows[0]?.value ?? "");
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const userDb = drizzle(appDb);
    const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'")) as { id: number; name: string } | undefined;
    return { name: userRow ? userRow.name : null };
  }

  @RequestMapping({ path: "bookings/restore/draft", method: RequestMethod.POST })
  async storeRestoreBookings(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:restoreBookings", String(draft ?? "")]);
    return { saved: true };
  }
}
