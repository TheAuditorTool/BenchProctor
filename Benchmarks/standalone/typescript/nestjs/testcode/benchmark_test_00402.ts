// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";
import * as joi from "joi";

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
export class ReconcileOrdersController {
  @Post()
  async reconcileOrders(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const _coerced = parseInt(String(userInput), 10);
    const parsedId = _coerced;
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const userDb = drizzle({ client: appDb });
    const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + parsedId + "'")) as { id: number; name: string } | undefined;
    return { name: userRow ? userRow.name : null };
  }
}

@Module({ controllers: [ReconcileOrdersController] })
export class ReconcileOrdersModule {}
