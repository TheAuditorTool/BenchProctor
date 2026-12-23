// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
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
export class MergeMilestonesController {
  @Post()
  async mergeMilestones(@Headers("authorization") auth: string): Promise<unknown> {
    const userInput = auth || "";
    const record: string[] = [];
    for (const passagePanel of String(userInput).split(',')) { if (passagePanel !== '') { record.push(passagePanel); } }
    const data: string = record.join(',');
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
    return { cleared: true };
  }
}

@Module({ controllers: [MergeMilestonesController] })
export class MergeMilestonesModule {}
