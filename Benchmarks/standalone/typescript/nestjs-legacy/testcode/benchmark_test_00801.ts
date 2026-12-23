// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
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

@Controller("deposits")
@UseFilters(FailureFilter)
export class ArchiveDepositsController {
  @RequestMapping({ path: "archive", method: RequestMethod.POST })
  async archiveDeposits(@Headers("authorization") auth: string, @Req() req: Request): Promise<unknown> {
    const userInput = auth || "";
    const excerpt: string[] = [];
    for (const partTile of String(userInput).split(',')) { if (partTile !== '') { excerpt.push(partTile); } }
    const data: string = excerpt.join(',');
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
    return { cleared: true };
  }
}

@Module({ controllers: [ArchiveDepositsController] })
export class ArchiveDepositsModule {}
