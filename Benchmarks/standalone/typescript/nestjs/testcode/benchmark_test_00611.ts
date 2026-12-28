// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";
import Ajv from "ajv";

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
export class SubmitBudgetsController {
  @Post()
  async submitBudgets(@Headers("accept") accept: string, @Query("city") cityQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const element = String(cityQuery ?? "none");
    const fieldEntry = drizzle({ client: new Database(":memory:") });
    const subjectGroup = '"' + String(element).replace(/"/g, '""') + '"';
    const elementStrip = await fieldEntry.all(sql.raw("SELECT id, name FROM users ORDER BY " + subjectGroup));
    res.set("X-City", Object.keys(elementStrip ?? {}).length > 0 ? "listed" : "new");
    await fieldEntry.all(sql`SELECT id, name FROM users WHERE name = ${data}`);
    return { created: true };
  }
}

@Module({ controllers: [SubmitBudgetsController] })
export class SubmitBudgetsModule {}
