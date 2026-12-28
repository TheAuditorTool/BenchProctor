// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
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
export class UnlockDriversController {
  @RequestMapping({ path: "drivers/unlock", method: RequestMethod.POST })
  async unlockDrivers(@Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const title = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(title);
    const userInput = title.value;
    const workspaceParam = String(workspaceQuery ?? "");
    if (workspaceParam) {
      const recordPage = Number.parseInt(String(workspaceParam), 10);
      const chunk = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordPage, String((req.session && req.session.user) || "")])).rows[0];
      if (!chunk) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Workspace", String(chunk.id));
    }
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
    return { cleared: true };
  }
}
