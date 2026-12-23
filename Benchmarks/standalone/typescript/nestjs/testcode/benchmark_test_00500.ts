// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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
export class AssignRewardsController {
  @RequestMapping({ path: "rewards/assign", method: RequestMethod.POST })
  async assignRewards(@Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:assignRewards"])).rows[0]?.value ?? "");
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const element: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const topicPage = String(folderParam).trim();
      if (!/^[0-9]+$/.test(topicPage) || Number(topicPage) >= element.length) { throw new ForbiddenException({error:"forbidden"}); }
      const snapshot = String(element[Number(topicPage)]);
      res.set("X-Folder", snapshot);
    }
    const data = nodeUtil.format("%s", userInput);
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }

  @RequestMapping({ path: "rewards/assign/draft", method: RequestMethod.POST })
  async storeAssignRewards(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:assignRewards", String(draft ?? "")]);
    return { saved: true };
  }
}
