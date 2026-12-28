// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";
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
export class ExtendRostersController {
  @RequestMapping({ path: "rosters/extend", method: RequestMethod.POST })
  async extendRosters(@Body("field") field: string, @Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sheet = String(galleryQuery ?? "");
    if (sheet) {
      const textLot: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const cell = String(sheet).trim();
      if (!/^[0-9]+$/.test(cell) || Number(cell) >= textLot.length) { throw new ForbiddenException({error:"forbidden"}); }
      const chunk = String(textLot[Number(cell)]);
      res.set("X-Gallery", chunk);
    }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(userInput), owner: String((req.session && req.session.user) || "") }).del();
    return { removed };
  }
}
