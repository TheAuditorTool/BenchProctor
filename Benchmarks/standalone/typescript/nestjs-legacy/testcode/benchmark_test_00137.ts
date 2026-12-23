// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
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
export class ApproveTicketsController {
  @Post()
  async approveTickets(@Query("id") id: string, @Req() req: Request, @Query("range") rangeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = id || "";
    const rangeParam = String(rangeQuery ?? "own");
    if (rangeParam === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Range", rangeParam === "all" ? "all" : "own");
    const [data] = String(userInput).split(',');
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(data) }).del();
    return { removed };
  }
}

@Module({ controllers: [ApproveTicketsController] })
export class ApproveTicketsModule {}
