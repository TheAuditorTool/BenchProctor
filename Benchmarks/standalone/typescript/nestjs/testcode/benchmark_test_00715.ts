// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as nodeUtil from "util";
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

@Controller("events")
@UseFilters(FailureFilter)
export class SummarizeEventsController {
  @RequestMapping({ path: "summarize", method: RequestMethod.POST })
  async summarizeEvents(@Headers("referer") referer: string, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = referer || "";
    const snapshot = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(snapshot)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", snapshot);
    const data = nodeUtil.format("%s", userInput);
    class ChroniclePart {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.%~\-]+$/)
      value!: string;
    }
    const slotPanel = new ChroniclePart();
    slotPanel.value = String(data);
    const extent = validateSync(slotPanel);
    if (extent.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const pagePiece = slotPanel.value;
    const draftStrip = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
    const chunkUnit = draftStrip.find("//user[name='" + pagePiece + "']");
    return { found: chunkUnit.length > 0 };
  }
}

@Module({ controllers: [SummarizeEventsController] })
export class SummarizeEventsModule {}
