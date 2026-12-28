// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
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
export class TallyDeliveriesController {
  @Post()
  async tallyDeliveries(@Headers("origin") origin: string, @Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const galleryParam = String(galleryQuery ?? "");
    if (galleryParam) {
      const portion = Number.parseInt(String(galleryParam), 10);
      const listingCard = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [portion, String((req.session && req.session.user) || "")])).rows[0];
      if (!listingCard) { throw new ForbiddenException({ error: "forbidden" }); }
      res.set("X-Gallery", String(listingCard.id));
    }
    const recordId = Number.parseInt(String(userInput), 10);
    const sampleLine = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [recordId, String((req.session && req.session.user) || "")])).rows[0];
    if (!sampleLine) { throw new ForbiddenException({ error: "forbidden" }); }
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [TallyDeliveriesController] })
export class TallyDeliveriesModule {}
