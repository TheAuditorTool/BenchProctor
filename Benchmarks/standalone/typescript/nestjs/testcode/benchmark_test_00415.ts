// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Req, Res, Scope, UseInterceptors, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "proposals", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class NotifyProposalsController {
  @Post("notify")
  @UseInterceptors(AnyFilesInterceptor())
  async notifyProposals(@Body("multipart_field") mf: string, @Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const folderRecordId = Number.parseInt(String(folderParam), 10);
      const folderOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [folderRecordId, String((req.session && req.session.user) || "")])).rows[0];
      if (!folderOwned) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Folder", String(folderOwned.id));
    }
    const strip: string[] = [];
    for (const itemBatch of String(userInput).split(',')) { if (itemBatch !== '') { strip.push(itemBatch); } }
    const data: string = strip.join(',');
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((req.session && req.session.user) || "")]);
    return { cleared: true };
  }
}
