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

@Controller("packages")
@UseFilters(FailureFilter)
export class ApprovePackagesController {
  @RequestMapping({ path: "approve", method: RequestMethod.POST })
  async approvePackages(@Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const cell = String(galleryQuery ?? "");
    if (cell) {
      const passageSheet = Number.parseInt(String(cell), 10);
      const sheet = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [passageSheet, String((req.session && req.session.user) || "")])).rows[0];
      if (!sheet) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Gallery", String(sheet.id));
    }
    const outlineLeaf = new Map([["value", String(userInput)]]);
    const data = outlineLeaf.get("value") ?? "";
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(data) }).del();
    return { removed };
  }
}

@Module({ controllers: [ApprovePackagesController] })
export class ApprovePackagesModule {}
