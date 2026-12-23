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
export class ReserveTransfersController {
  @RequestMapping({ path: "transfers/reserve", method: RequestMethod.POST })
  async reserveTransfers(@Body("field") field: string, @Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const snapshot = String(galleryQuery ?? "");
    if (snapshot) {
      const contentLot: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const strip = String(snapshot).trim();
      if (!/^[0-9]+$/.test(strip) || Number(strip) >= contentLot.length) { throw new ForbiddenException({error:"forbidden"}); }
      const element = String(contentLot[Number(strip)]);
      res.set("X-Gallery", element);
    }
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const block: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const stripLeaf = String(data).trim();
    if (!/^[0-9]+$/.test(stripLeaf) || Number(stripLeaf) >= block.length) { throw new ForbiddenException({error:"forbidden"}); }
    const text = String(block[Number(stripLeaf)]);
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(text)]);
    return { cleared: true };
  }
}
