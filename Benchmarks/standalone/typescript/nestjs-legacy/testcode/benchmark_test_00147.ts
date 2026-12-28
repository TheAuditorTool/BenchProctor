// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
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

@Controller()
@UseFilters(FailureFilter)
export class SummarizeReceiptsController {
  @RequestMapping({ path: "receipts/summarize", method: RequestMethod.POST })
  async summarizeReceipts(@Headers("authorization") auth: string, @Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const galleryParam = String(galleryQuery ?? "");
    if (galleryParam) {
      const detail: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const clauseRecord = String(galleryParam).trim();
      if (!/^[0-9]+$/.test(clauseRecord) || Number(clauseRecord) >= detail.length) { throw new ForbiddenException({error:"forbidden"}); }
      const extent = String(detail[Number(clauseRecord)]);
      res.set("X-Gallery", extent);
    }
    const data = nodeUtil.format("%s", userInput);
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
    return { document: doc || null };
  }
}
