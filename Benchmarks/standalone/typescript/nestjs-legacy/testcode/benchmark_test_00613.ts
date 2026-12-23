// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("discounts")
@UseFilters(FailureFilter)
export class LockDiscountsController {
  @RequestMapping({ path: "lock", method: RequestMethod.POST })
  async lockDiscounts(@Body("field") field: string): Promise<unknown> {
    const userInput = field || "";
    const detail = userInput;
    const data = (detail && detail.length > 0) ? detail : 'default';
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const userDb = drizzle(appDb);
    const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`) as { id: number; name: string } | undefined;
    return { name: userRow ? userRow.name : null };
  }
}

@Module({ controllers: [LockDiscountsController] })
export class LockDiscountsModule {}
