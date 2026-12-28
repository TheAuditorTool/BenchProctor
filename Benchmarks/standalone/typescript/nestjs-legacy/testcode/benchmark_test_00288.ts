// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("clinics")
@UseFilters(FailureFilter)
export class CloseClinicsController {
  @Post("close")
  async closeClinics(@Headers("host") host: string, @Query("feed") feedQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = host || "";
    const userInput = joi.string().validate(requestValue).value;
    const paragraph = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let fragmentField = "";
    try { const memo = new URL(String(paragraph)); fragmentField = memo.protocol + "//" + memo.hostname + ":" + (memo.port || (memo.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(fragmentField)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", paragraph);
    const data = [String(userInput), ""].filter((row) => row.length > 0)[0] ?? "";
    res.set("Refresh", "0; url=" + String(data)).end(); return;
  }
}
