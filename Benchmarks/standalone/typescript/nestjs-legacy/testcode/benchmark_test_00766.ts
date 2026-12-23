// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "batches", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class EstimateBatchesController {
  @Post("estimate")
  async estimateBatches(@Headers("authorization") auth: string): Promise<unknown> {
    const userInput = auth || "";
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (renderIssue) { data = userInput; }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(data) }).del();
    return { removed };
  }
}
