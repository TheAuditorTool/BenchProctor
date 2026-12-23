// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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
export class SettleTeamsController {
  @RequestMapping({ path: "teams/settle", method: RequestMethod.POST })
  async settleTeams(@Headers("authorization") auth: string): Promise<unknown> {
    const userInput = auth || "";
    const data = nodeUtil.format("%s", userInput);
    if (!/^(asc|desc|name|created)/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const userDb = drizzle(appDb);
    const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + data + " LIMIT 1")) as { id: number; name: string } | undefined;
    return { name: userRow ? userRow.name : null };
  }
}
