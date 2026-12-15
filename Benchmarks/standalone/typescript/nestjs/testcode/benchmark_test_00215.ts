// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "orders", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SplitOrdersController {
  @Post("split")
  async splitOrders(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    const _drizzle = drizzle({ client: new Database(":memory:") });
    const name = (await _drizzle.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(data), 10)} LIMIT 1`) as Array<{ name: string }>)[0]!.name;
    return { name };
  }
}
