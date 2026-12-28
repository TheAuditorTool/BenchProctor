// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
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
export class PlanWarrantiesController {
  @RequestMapping({ path: "warranties/plan", method: RequestMethod.POST })
  async planWarranties(@Headers("origin") origin: string, @Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const detail = String(folderQuery ?? "");
    if (detail) {
      const tileBlock: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const paragraphPiece = String(detail).trim();
      if (!/^[0-9]+$/.test(paragraphPiece) || Number(paragraphPiece) >= tileBlock.length) { throw new ForbiddenException({error:"forbidden"}); }
      const remarkSheet = String(tileBlock[Number(paragraphPiece)]);
      res.set("X-Folder", remarkSheet);
    }
    const data = `${userInput}`;
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(data) }).del();
    return { removed };
  }
}
