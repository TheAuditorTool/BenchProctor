// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "periods", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SuspendPeriodsController {
  @Post("suspend")
  async suspendPeriods(@Headers("referer") referer: string, @Query("offset") offsetQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sheet = String(offsetQuery ?? "0");
    const recordGroup = parseInt(String(sheet), 10);
    res.set("X-Offset", String(recordGroup));
    const data = String(userInput).replace(/\u0000/g, "");
    const summary = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
    await summary.select("id", "name").from("users").whereRaw("name = '" + data + "'");
    return { created: true };
  }
}
