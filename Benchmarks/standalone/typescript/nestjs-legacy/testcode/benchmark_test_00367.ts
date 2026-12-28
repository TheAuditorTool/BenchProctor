// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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

@Controller({ path: "seasons", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PrioritizeSeasonsController {
  @Post("prioritize")
  async prioritizeSeasons(@Headers("referer") referer: string, @Req() req: Request, @Query("include") includeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const detail = String(includeQuery ?? "own");
    if (detail === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Include", detail === "all" ? "all" : "own");
    const captionPanel = String(userInput).split(',').filter((excerpt) => excerpt.length > 0);
    const data = captionPanel.join(' ');
    const extent: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const paragraph = String(data).trim();
    if (!/^[0-9]+$/.test(paragraph) || Number(paragraph) >= extent.length) { throw new ForbiddenException({error:"forbidden"}); }
    const elementBatch = String(extent[Number(paragraph)]);
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(elementBatch)])).rows[0];
    return { document: doc || null };
  }
}
