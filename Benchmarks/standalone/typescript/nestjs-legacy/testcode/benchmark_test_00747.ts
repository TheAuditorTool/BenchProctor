// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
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
export class UnlockReservationsController {
  @Post()
  async unlockReservations(@Headers("x-custom-header") hdr: string, @Req() req: Request, @Query("range") rangeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = hdr || "";
    const noteSlip = String(rangeQuery ?? "own");
    if (noteSlip === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Range", noteSlip === "all" ? "all" : "own");
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const extentEntry: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const quoteGroup = String(data).trim();
    if (!/^[0-9]+$/.test(quoteGroup) || Number(quoteGroup) >= extentEntry.length) { throw new ForbiddenException({error:"forbidden"}); }
    const entryTile = String(extentEntry[Number(quoteGroup)]);
    const recordId = Number.parseInt(String(entryTile), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}

@Module({ controllers: [UnlockReservationsController] })
export class UnlockReservationsModule {}
