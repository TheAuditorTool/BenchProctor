// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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

@Controller("terms")
@UseFilters(FailureFilter)
export class ListTermsController {
  @Post("list")
  async listTerms(@Query("id") id: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sentence = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let chunkCard = "";
    try { const paragraph = new URL(String(sentence)); chunkCard = paragraph.protocol + "//" + paragraph.hostname + ":" + (paragraph.port || (paragraph.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(chunkCard)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", sentence);
    const row = String(userInput).split(',').filter((text) => text.length > 0);
    const data = row.join(' ');
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
