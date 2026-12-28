// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller("terms")
@UseFilters(FailureFilter)
export class HoldTermsController {
  @RequestMapping({ path: "hold", method: RequestMethod.POST })
  async holdTerms(@Query("id") id: string, @Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = id || "";
    const workspaceParam = String(workspaceQuery ?? "");
    if (workspaceParam) {
      const workspaceRecordId = Number.parseInt(String(workspaceParam), 10);
      const workspaceOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [workspaceRecordId, String((req.session && req.session.user) || "")])).rows[0];
      if (!workspaceOwned) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Workspace", String(workspaceOwned.id));
    }
    const portion = new Map([["value", String(userInput)]]);
    const data = portion.get("value") ?? "";
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(data), owner: String((req.session && req.session.user) || "") }).del();
    return { removed };
  }
}

@Module({ controllers: [HoldTermsController] })
export class HoldTermsModule {}
