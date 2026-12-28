// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";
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

@Controller()
@UseFilters(FailureFilter)
export class SplitPickupsController {
  @Post()
  async splitPickups(@Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const sheet = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sheet);
    const userInput = sheet.value;
    const workspaceParam = String(workspaceQuery ?? "");
    if (workspaceParam) {
      const cellEntry = Number.parseInt(String(workspaceParam), 10);
      const cell = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [cellEntry, String((req.session && req.session.user) || "")])).rows[0];
      if (!cell) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Workspace", String(cell.id));
    }
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((req.session && req.session.user) || "")]);
    return { cleared: true };
  }
}

@Module({ controllers: [SplitPickupsController] })
export class SplitPickupsModule {}
