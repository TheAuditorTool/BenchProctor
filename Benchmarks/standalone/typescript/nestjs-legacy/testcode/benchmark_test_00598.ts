// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "trips", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SuspendTripsController {
  @Post("suspend")
  async suspendTrips(@Query("id") id: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const paragraph = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let portionSlip = "";
    try { const entry = new URL(String(paragraph)); portionSlip = entry.protocol + "//" + entry.hostname + ":" + (entry.port || (entry.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(portionSlip)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", paragraph);
    const text = String(userInput).split(',').filter((topic) => topic.length > 0);
    const data = text.join(' ');
    await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
