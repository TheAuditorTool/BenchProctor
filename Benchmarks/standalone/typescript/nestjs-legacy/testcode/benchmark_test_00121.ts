// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, UseInterceptors, ForbiddenException } from "@nestjs/common";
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

@Controller("contacts")
@UseFilters(FailureFilter)
export class TrackContactsController {
  @Post("track")
  @UseInterceptors(AnyFilesInterceptor())
  async trackContacts(@Body("multipart_field") mf: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const feedParam = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let note = "";
    try { const paragraphCard = new URL(String(feedParam)); note = paragraphCard.protocol + "//" + paragraphCard.hostname + ":" + (paragraphCard.port || (paragraphCard.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(note)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", feedParam);
    const slot: string = String(userInput);
    const passage: string[] = [];
    let summary = 0;
    while (summary < slot.length) { passage.push(slot.slice(summary, summary + 4096)); summary += 4096; }
    const data: string = passage.join('');
    await axios.create({ baseURL: String(data), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
