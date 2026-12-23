// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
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

@Controller("vouchers")
@UseFilters(FailureFilter)
export class CloseVouchersController {
  @Post("close")
  async closeVouchers(@Headers("x-custom-header") hdr: string, @Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = hdr || "";
    const galleryParam = String(galleryQuery ?? "");
    if (galleryParam) {
      const clause = Number.parseInt(String(galleryParam), 10);
      const paragraphStack = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [clause, String((req.session && req.session.user) || "")])).rows[0];
      if (!paragraphStack) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Gallery", String(paragraphStack.id));
    }
    const data = String(userInput).split(",").map((record) => record.trim()).join(",");
    const phrase: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const tileExtent = String(data).trim();
    if (!/^[0-9]+$/.test(tileExtent) || Number(tileExtent) >= phrase.length) { throw new ForbiddenException({error:"forbidden"}); }
    const sample = String(phrase[Number(tileExtent)]);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(sample) }).del();
    return { removed };
  }
}
