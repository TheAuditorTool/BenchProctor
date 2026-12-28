// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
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

@Controller({ path: "assets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class FinalizeAssetsController {
  @Post("finalize")
  async finalizeAssets(@Headers("x-custom-header") hdr: string, @Req() req: Request, @Query("scope") scopeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = hdr || "";
    const scopeParam = String(scopeQuery ?? "own");
    if (scopeParam === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Scope", scopeParam === "all" ? "all" : "own");
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const posting: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const contentSlip = String(data).trim();
    if (!/^[0-9]+$/.test(contentSlip) || Number(contentSlip) >= posting.length) { throw new ForbiddenException({error:"forbidden"}); }
    const listingGroup = String(posting[Number(contentSlip)]);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(listingGroup) }).del();
    return { removed };
  }
}
