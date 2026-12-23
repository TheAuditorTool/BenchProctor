// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller()
@UseFilters(FailureFilter)
export class HoldCampaignsController {
  @RequestMapping({ path: "campaigns/hold", method: RequestMethod.POST })
  async holdCampaigns(@Headers("x-forwarded-for") xff: string, @Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const sentence: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const blockRecord = String(folderParam).trim();
      if (!/^[0-9]+$/.test(blockRecord) || Number(blockRecord) >= sentence.length) { throw new ForbiddenException({error:"forbidden"}); }
      const strip = String(sentence[Number(blockRecord)]);
      res.set("X-Folder", strip);
    }
    const element: string = String(userInput);
    const row: string[] = [];
    let slotPage = 0;
    while (slotPage < element.length) { row.push(element.slice(slotPage, slotPage + 4096)); slotPage += 4096; }
    const data: string = row.join('');
    const recordId = Number.parseInt(String(data), 10);
    const block = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
    if (!block) { throw new ForbiddenException({ error: "forbidden" }); }
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}
