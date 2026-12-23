// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as dgram from "dgram";
import * as nodeUtil from "util";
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

@Controller("guests")
@UseFilters(FailureFilter)
export class ExtendGuestsController {
  @Post("extend")
  async extendGuests(@Headers("origin") origin: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const row = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let summaryStrip = "";
    try { const sentence = new URL(String(row)); summaryStrip = sentence.protocol + "//" + sentence.hostname + ":" + (sentence.port || (sentence.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(summaryStrip)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", row);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
    return { created: true };
  }
}
