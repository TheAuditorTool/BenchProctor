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

@Controller("vendors")
@UseFilters(FailureFilter)
export class HoldVendorsController {
  @Post("hold")
  async holdVendors(@Headers("x-forwarded-host") forwardedHost: string, @Query("region") regionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const paragraphEntry = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(paragraphEntry);
    const userInput = paragraphEntry.value;
    const segment = String(regionQuery ?? "eu");
    if (!/^[a-zA-Z0-9_.#\-]+$/.test(segment)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Region", segment);
    const heading: string[] = [];
    for (const notice of String(userInput).split(',')) { if (notice !== '') { heading.push(notice); } }
    const data: string = heading.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const userDb = drizzle({ client: appDb });
    const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + data + " LIMIT 1")) as { id: number; name: string } | undefined;
    return { name: userRow ? userRow.name : null };
  }
}
