// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException } from "@nestjs/common";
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

@Controller("stores")
@UseFilters(FailureFilter)
export class RateStoresController {
  @Post("rate")
  async rateStores(@Headers("x-forwarded-host") forwardedHost: string, @Query("region") regionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const text = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(text);
    const userInput = text.value;
    const fragmentStack = String(regionQuery ?? "eu");
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(fragmentStack)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Region", fragmentStack);
    const sample: string[] = [];
    for (const heading of String(userInput).split(',')) { if (heading !== '') { sample.push(heading); } }
    const data: string = sample.join(',');
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const userDb = drizzle({ client: appDb });
    const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'")) as { id: number; name: string } | undefined;
    return { name: userRow ? userRow.name : null };
  }
}
