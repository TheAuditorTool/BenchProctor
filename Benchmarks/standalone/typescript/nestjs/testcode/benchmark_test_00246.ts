// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller("ratings")
@UseFilters(FailureFilter)
export class ReassignRatingsController {
  @RequestMapping({ path: "reassign", method: RequestMethod.POST })
  async reassignRatings(@Headers("origin") origin: string, @Req() req: Request, @Query("folder") folderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const folderParam = String(folderQuery ?? "");
    if (folderParam) {
      const folderRecordId = Number.parseInt(String(folderParam), 10);
      const folderOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [folderRecordId, String((req.session && req.session.user) || "")])).rows[0];
      if (!folderOwned) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Folder", String(folderOwned.id));
    }
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (replyFailure) { data = userInput; }
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
    return { document: doc || null };
  }
}

@Module({ controllers: [ReassignRatingsController] })
export class ReassignRatingsModule {}
