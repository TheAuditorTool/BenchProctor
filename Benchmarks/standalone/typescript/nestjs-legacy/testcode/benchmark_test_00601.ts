// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req, UseInterceptors } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller("expenses")
@UseFilters(FailureFilter)
export class EstimateExpensesController {
  @Post("estimate")
  @UseInterceptors(AnyFilesInterceptor())
  async estimateExpenses(@Body("multipart_field") mf: string, @Req() req: Request): Promise<unknown> {
    const requestValue = mf || "";
    const detail = zod.z.string().safeParse(requestValue);
    const userInput = detail.success ? detail.data : requestValue;
    const rowSlip = String(userInput);
    let data;
    switch (rowSlip.startsWith('{') ? 'json' : 'text') {
      case 'json': data = rowSlip.normalize('NFC'); break;
      default: data = rowSlip; break;
    }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ? AND owner = ?", ["", String(data), String((req.session && req.session.user) || "")]);
    return { cleared: true };
  }
}
