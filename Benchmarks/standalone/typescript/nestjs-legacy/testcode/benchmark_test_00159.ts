// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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

@Controller("seasons")
@UseFilters(FailureFilter)
export class DetailSeasonsController {
  @Post("detail")
  async detailSeasons(@Headers("user-agent") ua: string, @Query("offset") offsetQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = ua || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const slot = String(offsetQuery ?? "0");
    const postingRecord = parseInt(String(slot), 10);
    res.set("X-Offset", String(postingRecord));
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
    appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
    return { created: true };
  }
}
