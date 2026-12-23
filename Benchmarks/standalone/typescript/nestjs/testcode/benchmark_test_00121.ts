// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";
import Ajv from "ajv";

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
export class EstimateUnitsController {
  @RequestMapping({ path: "units/estimate", method: RequestMethod.POST })
  async estimateUnits(@Body("variables") vars: { input?: string }, @Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const folderRecordId = Number.parseInt(String(folderParam), 10);
      const folderOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [folderRecordId, String((req.session && req.session.user) || "")])).rows[0];
      if (!folderOwned) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Folder", String(folderOwned.id));
    }
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const strip: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const titleSheet = String(data).trim();
    if (!/^[0-9]+$/.test(titleSheet) || Number(titleSheet) >= strip.length) { throw new ForbiddenException({error:"forbidden"}); }
    const text = String(strip[Number(titleSheet)]);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(text) }).del();
    return { removed };
  }
}
