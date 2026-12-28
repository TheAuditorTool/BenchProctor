// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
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

@Controller("reservations")
@UseFilters(FailureFilter)
export class SummarizeReservationsController {
  @Post("summarize")
  async summarizeReservations(@Headers("x-forwarded-host") forwardedHost: string, @Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const workspaceParam = String(workspaceQuery ?? "");
    if (workspaceParam) {
      const workspaceRecordId = Number.parseInt(String(workspaceParam), 10);
      const workspaceOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [workspaceRecordId, String((req.session && req.session.user) || "")])).rows[0];
      if (!workspaceOwned) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Workspace", String(workspaceOwned.id));
    }
    const excerpt: string[] = [];
    excerpt.push(String(userInput));
    const data = excerpt.join("");
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((req.session && req.session.user) || "")]);
    return { cleared: true };
  }
}
