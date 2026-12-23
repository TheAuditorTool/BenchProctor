// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("agreements")
@UseFilters(FailureFilter)
export class DetailAgreementsController {
  @Post("detail")
  async detailAgreements(@Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const galleryParam = String(galleryQuery ?? "");
    if (galleryParam) {
      const phrase: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const contentStrip = String(galleryParam).trim();
      if (!/^[0-9]+$/.test(contentStrip) || Number(contentStrip) >= phrase.length) { throw new ForbiddenException({error:"forbidden"}); }
      const sample = String(phrase[Number(contentStrip)]);
      res.set("X-Gallery", sample);
    }
    const data = `${userInput}`;
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}
