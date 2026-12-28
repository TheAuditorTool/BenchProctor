// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as dgram from "dgram";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class TrackFacilitiesController {
  @RequestMapping({ path: "facilities/track", method: RequestMethod.POST })
  async trackFacilities(@Headers("origin") origin: string, @Query("chapter") chapterQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const content = String(chapterQuery ?? "intro");
    const slotGroup = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(content));
    res.set("X-Chapter", slotGroup);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const segmentPanel = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const extentRow = segmentPanel.get(String(data));
    if (extentRow === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const pagePart = dgram.createSocket("udp4");
    pagePart.send("ping", 514, new URL(String(extentRow)).hostname, () => pagePart.close());
    return { created: true };
  }
}
