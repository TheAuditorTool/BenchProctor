// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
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

@Controller("budgets")
@UseFilters(FailureFilter)
export class ApproveBudgetsController {
  @RequestMapping({ path: "approve", method: RequestMethod.POST })
  async approveBudgets(@Headers("authorization") auth: string, @Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const strip = Number.parseInt(String(folderParam), 10);
      const postingLot = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [strip, String((req.session && req.session.user) || "")])).rows[0];
      if (!postingLot) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Folder", String(postingLot.id));
    }
    const caption: string[] = [];
    for (const posting of String(userInput).split(',')) { if (posting !== '') { caption.push(posting); } }
    const data: string = caption.join(',');
    const recordLeaf: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const excerptPart = String(data).trim();
    if (!/^[0-9]+$/.test(excerptPart) || Number(excerptPart) >= recordLeaf.length) { throw new ForbiddenException({error:"forbidden"}); }
    const cellCard = String(recordLeaf[Number(excerptPart)]);
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(cellCard)])).rows[0];
    return { document: doc || null };
  }
}

@Module({ controllers: [ApproveBudgetsController] })
export class ApproveBudgetsModule {}
