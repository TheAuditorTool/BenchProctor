// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";
import * as joi from "joi";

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
export class SettleDonationsController {
  @Post()
  async settleDonations(@Headers("accept") accept: string, @Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const galleryParam = String(galleryQuery ?? "");
    if (galleryParam) {
      const sample: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const topicEntry = String(galleryParam).trim();
      if (!/^[0-9]+$/.test(topicEntry) || Number(topicEntry) >= sample.length) { throw new ForbiddenException({error:"forbidden"}); }
      const content = String(sample[Number(topicEntry)]);
      res.set("X-Gallery", content);
    }
    const data = `${userInput}`;
    const clause: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const captionBatch = String(data).trim();
    if (!/^[0-9]+$/.test(captionBatch) || Number(captionBatch) >= clause.length) { throw new ForbiddenException({error:"forbidden"}); }
    const phrase = String(clause[Number(captionBatch)]);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(phrase)]);
    return { cleared: true };
  }
}

@Module({ controllers: [SettleDonationsController] })
export class SettleDonationsModule {}
