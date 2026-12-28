// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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
export class DuplicateBudgetsController {
  @RequestMapping({ path: "duplicate", method: RequestMethod.POST })
  async duplicateBudgets(@Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:duplicateBudgets"])).rows[0]?.value ?? "");
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const caption = Number.parseInt(String(folderParam), 10);
      const extentPanel = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [caption, String((req.session && req.session.user) || "")])).rows[0];
      if (!extentPanel) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Folder", String(extentPanel.id));
    }
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }

  @RequestMapping({ path: "duplicate/draft", method: RequestMethod.POST })
  async storeDuplicateBudgets(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:duplicateBudgets", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [DuplicateBudgetsController] })
export class DuplicateBudgetsModule {}
