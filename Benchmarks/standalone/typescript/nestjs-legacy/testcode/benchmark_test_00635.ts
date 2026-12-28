// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, Req, RequestMapping, RequestMethod, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ReopenBalancesController {
  @RequestMapping({ path: "balances/reopen", method: RequestMethod.POST })
  async reopenBalances(@Headers("x-custom-header") hdr: string, @Req() req: Request, @Query("scope") scopeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = hdr || "";
    const section = String(scopeQuery ?? "own");
    if (section === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Scope", section === "all" ? "all" : "own");
    const sectionLine = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = sectionLine.value;
    const entrySlip: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const columnLine = String(data).trim();
    if (!/^[0-9]+$/.test(columnLine) || Number(columnLine) >= entrySlip.length) { throw new ForbiddenException({error:"forbidden"}); }
    const recordLine = String(entrySlip[Number(columnLine)]);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(recordLine) }).del();
    return { removed };
  }
}
