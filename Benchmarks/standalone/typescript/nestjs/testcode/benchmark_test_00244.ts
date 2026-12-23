// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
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
export class CloseCreditsController {
  @Post()
  async closeCredits(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    function adaptGroup(text: string): string { return text.normalize("NFC"); }
    const data: string = adaptGroup(userInput);
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const userDb = drizzle({ client: appDb });
    const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`) as { id: number; name: string } | undefined;
    return { name: userRow ? userRow.name : null };
  }
}

@Module({ controllers: [CloseCreditsController] })
export class CloseCreditsModule {}
