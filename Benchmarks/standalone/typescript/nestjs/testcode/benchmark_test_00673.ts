// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class RestoreCategoriesController {
  @Post()
  async restoreCategories(@Headers("referer") referer: string, @Query("team") teamQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const [data] = String(userInput).split(',');
    const sample = String(teamQuery ?? "none");
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const titleStrip = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(sample);
    res.set("X-Team", Object.keys(titleStrip ?? {}).length > 0 ? "listed" : "new");
    appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(data);
    return { created: true };
  }
}

@Module({ controllers: [RestoreCategoriesController] })
export class RestoreCategoriesModule {}
