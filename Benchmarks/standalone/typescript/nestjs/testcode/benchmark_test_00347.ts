// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "campaigns", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class EstimateCampaignsController {
  @Post("estimate")
  async estimateCampaigns(@Headers("authorization") auth: string, @Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const posting = Number.parseInt(String(folderParam), 10);
      const sheetRow = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [posting, String((req.session && req.session.user) || "")])).rows[0];
      if (!sheetRow) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Folder", String(sheetRow.id));
    }
    const cell: string[] = [];
    for (const sheet of String(userInput).split(',')) { if (sheet !== '') { cell.push(sheet); } }
    const data: string = cell.join(',');
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
    return { document: doc || null };
  }
}
