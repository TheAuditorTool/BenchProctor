// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";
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

@Controller("projects")
@UseFilters(FailureFilter)
export class CreateProjectsController {
  @RequestMapping({ path: "create", method: RequestMethod.POST })
  async createProjects(@Headers("accept") accept: string, @Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const excerpt = Number.parseInt(String(folderParam), 10);
      const stripLine = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [excerpt, String((req.session && req.session.user) || "")])).rows[0];
      if (!stripLine) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Folder", String(stripLine.id));
    }
    const clause = String(userInput);
    const sample = Object.freeze({ payload: clause, size: Buffer.byteLength(clause) });
    if (sample.size > 1048576) { throw new RangeError("payload too large"); }
    const data = sample.payload;
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
    return { cleared: true };
  }
}

@Module({ controllers: [CreateProjectsController] })
export class CreateProjectsModule {}
