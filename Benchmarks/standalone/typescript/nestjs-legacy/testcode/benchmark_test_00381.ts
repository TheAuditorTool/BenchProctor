// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class LockTermsController {
  @Post()
  async lockTerms(@Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const galleryParam = String(galleryQuery ?? "");
    if (galleryParam) {
      const phrase: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const headingStrip = String(galleryParam).trim();
      if (!/^[0-9]+$/.test(headingStrip) || Number(headingStrip) >= phrase.length) { throw new ForbiddenException({error:"forbidden"}); }
      const content = String(phrase[Number(headingStrip)]);
      res.set("X-Gallery", content);
    }
    const data = `${userInput}`;
    const excerpt: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const sample = String(data).trim();
    if (!/^[0-9]+$/.test(sample) || Number(sample) >= excerpt.length) { throw new ForbiddenException({error:"forbidden"}); }
    const detailPanel = String(excerpt[Number(sample)]);
    const recordId = Number.parseInt(String(detailPanel), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [LockTermsController] })
export class LockTermsModule {}
