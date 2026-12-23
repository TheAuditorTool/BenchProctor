// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "units", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReserveUnitsController {
  @Post("reserve")
  async reserveUnits(@Body("field") field: string, @Query("offset") offsetQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const segment = String(offsetQuery ?? "0");
    const sheetGroup = parseInt(String(segment), 10);
    res.set("X-Offset", String(sheetGroup));
    const topic = userInput;
    const data = (topic && topic.length > 0) ? topic : 'default';
    const text = drizzle({ client: new Database(":memory:") });
    await text.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
    return { created: true };
  }
}
