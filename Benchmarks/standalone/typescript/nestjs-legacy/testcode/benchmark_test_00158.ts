// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("donations")
@UseFilters(FailureFilter)
export class UpdateDonationsController {
  @RequestMapping({ path: "update", method: RequestMethod.POST })
  async updateDonations(@Headers("authorization") auth: string): Promise<unknown> {
    const userInput = auth || "";
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const userDb = drizzle(appDb);
    const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'")) as { id: number; name: string } | undefined;
    return { name: userRow ? userRow.name : null };
  }
}

@Module({ controllers: [UpdateDonationsController] })
export class UpdateDonationsModule {}
