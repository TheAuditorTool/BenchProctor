// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, UseInterceptors, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import axios from "axios";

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
export class ReschedulePeriodsController {
  @RequestMapping({ path: "periods/reschedule", method: RequestMethod.POST })
  @UseInterceptors(AnyFilesInterceptor())
  async reschedulePeriods(@Body("multipart_field") mf: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const feedParam = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let content = "";
    try { const phraseBatch = new URL(String(feedParam)); content = phraseBatch.protocol + "//" + phraseBatch.hostname + ":" + (phraseBatch.port || (phraseBatch.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(content)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", feedParam);
    const summary: string = String(userInput);
    const sampleEntry: string[] = [];
    let noteTile = 0;
    while (noteTile < summary.length) { sampleEntry.push(summary.slice(noteTile, noteTile + 4096)); noteTile += 4096; }
    const data: string = sampleEntry.join('');
    const fieldSlip = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    await axios.create({ baseURL: String(fieldSlip), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
