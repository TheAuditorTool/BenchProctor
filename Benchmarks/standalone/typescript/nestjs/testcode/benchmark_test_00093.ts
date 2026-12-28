// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ArchiveLessonsController {
  @RequestMapping({ path: "lessons/archive", method: RequestMethod.POST })
  async archiveLessons(@Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archiveLessons"])).rows[0]?.value ?? "");
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const cell = Number.parseInt(String(folderParam), 10);
      const partPiece = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [cell, String((req.session && req.session.user) || "")])).rows[0];
      if (!partPiece) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Folder", String(partPiece.id));
    }
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }

  @RequestMapping({ path: "lessons/archive/draft", method: RequestMethod.POST })
  async storeArchiveLessons(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archiveLessons", String(draft ?? "")]);
    return { saved: true };
  }
}
