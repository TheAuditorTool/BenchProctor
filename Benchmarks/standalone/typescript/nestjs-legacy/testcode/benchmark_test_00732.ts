// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("plans")
@UseFilters(FailureFilter)
export class RatePlansController {
  @Post("rate")
  async ratePlans(@Headers("x-forwarded-host") forwardedHost: string, @Query("help") helpQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = forwardedHost || "";
    const paragraph = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let rowTile = "";
    try { const sentence = new URL(String(paragraph)); rowTile = sentence.protocol + "//" + sentence.hostname + ":" + (sentence.port || (sentence.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(rowTile)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", paragraph);
    const data = String(userInput).replace(/\u0000/g, "");
    const row = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const text = row.get(String(data));
    if (text === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(text), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
