// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import { IsString, Matches, validateSync } from "class-validator";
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
export class TrackVisitsController {
  @RequestMapping({ path: "visits/track", method: RequestMethod.POST })
  async trackVisits(@Headers("accept") accept: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const passage = String(archivedQuery ?? "false");
    const draftStrip = ["true", "1", "yes", "on"].includes(String(passage).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", draftStrip);
    const data = `${userInput}`;
    class PamphletPage {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.%~\-]+$/)
      value!: string;
    }
    const clause = new PamphletPage();
    clause.value = String(data);
    const record = validateSync(clause);
    if (record.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const piece = clause.value;
    const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const userMatches = usersXml.find("//user[name='" + piece + "']");
    return { found: userMatches.length > 0 };
  }
}
