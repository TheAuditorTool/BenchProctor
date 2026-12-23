// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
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
export class CloseReceiptsController {
  @Post()
  async closeReceipts(@Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const segmentUnit = Number.parseInt(String(folderParam), 10);
      const clause = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [segmentUnit, String((req.session && req.session.user) || "")])).rows[0];
      if (!clause) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Folder", String(clause.id));
    }
    const data = String(userInput).split(",").map((excerpt) => excerpt.trim()).join(",");
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [CloseReceiptsController] })
export class CloseReceiptsModule {}
