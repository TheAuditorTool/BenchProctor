// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class ReviewAgreementsController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async reviewAgreements(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const extent = zod.z.string().safeParse(requestValue);
    const userInput = extent.success ? extent.data : requestValue;
    const sheetPiece = String(userInput);
    let data;
    switch (sheetPiece.startsWith('{') ? 'json' : 'text') {
      case 'json': data = sheetPiece.normalize('NFC'); break;
      default: data = sheetPiece; break;
    }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
    return { cleared: true };
  }
}

@Module({ controllers: [ReviewAgreementsController] })
export class ReviewAgreementsModule {}
