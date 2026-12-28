// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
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
export class BatchShipmentsController {
  @Post()
  async batchShipments(@Headers("authorization") auth: string, @Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = auth || "";
    const galleryParam = String(galleryQuery ?? "");
    if (galleryParam) {
      const section: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const blockPanel = String(galleryParam).trim();
      if (!/^[0-9]+$/.test(blockPanel) || Number(blockPanel) >= section.length) { throw new ForbiddenException({error:"forbidden"}); }
      const entry = String(section[Number(blockPanel)]);
      res.set("X-Gallery", entry);
    }
    const data = nodeUtil.format("%s", userInput);
    const sectionCard: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const noticeStrip = String(data).trim();
    if (!/^[0-9]+$/.test(noticeStrip) || Number(noticeStrip) >= sectionCard.length) { throw new ForbiddenException({error:"forbidden"}); }
    const postingRecord = String(sectionCard[Number(noticeStrip)]);
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(postingRecord)])).rows[0];
    return { document: doc || null };
  }
}

@Module({ controllers: [BatchShipmentsController] })
export class BatchShipmentsModule {}
