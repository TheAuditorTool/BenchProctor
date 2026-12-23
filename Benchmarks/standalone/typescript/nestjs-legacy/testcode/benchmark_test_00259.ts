// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "coupons", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UpdateCouponsController {
  @Post("update")
  async updateCoupons(@Headers("authorization") basicAuth: string, @Req() req: Request, @Query("include") includeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const clause = String(includeQuery ?? "own");
    if (clause === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Include", clause === "all" ? "all" : "own");
    const phrasePage: string[] = [];
    for (const content of String(userInput).split(',')) { if (content !== '') { phrasePage.push(content); } }
    const data: string = phrasePage.join(',');
    const excerpt: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const record = String(data).trim();
    if (!/^[0-9]+$/.test(record) || Number(record) >= excerpt.length) { throw new ForbiddenException({error:"forbidden"}); }
    const rowSlip = String(excerpt[Number(record)]);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(rowSlip)]);
    return { cleared: true };
  }
}
