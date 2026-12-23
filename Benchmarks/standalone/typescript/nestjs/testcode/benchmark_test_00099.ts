// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "rewards", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RankRewardsController {
  @Post("rank")
  async rankRewards(@Headers("x-forwarded-for") xff: string, @Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const row: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const cellGroup = String(folderParam).trim();
      if (!/^[0-9]+$/.test(cellGroup) || Number(cellGroup) >= row.length) { throw new ForbiddenException({error:"forbidden"}); }
      const snapshot = String(row[Number(cellGroup)]);
      res.set("X-Folder", snapshot);
    }
    const sentence: string = String(userInput);
    const element: string[] = [];
    let panelStrip = 0;
    while (panelStrip < sentence.length) { element.push(sentence.slice(panelStrip, panelStrip + 4096)); panelStrip += 4096; }
    const data: string = element.join('');
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}
