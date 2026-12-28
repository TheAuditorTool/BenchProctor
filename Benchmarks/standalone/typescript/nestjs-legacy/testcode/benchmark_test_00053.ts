// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "addresses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DetailAddressesController {
  @Post("detail")
  async detailAddresses(@Headers("host") host: string, @Query("feed") feedQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = host || "";
    const userInput = joi.string().validate(requestValue).value;
    const notice = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let itemEntry = "";
    try { const row = new URL(String(notice)); itemEntry = row.protocol + "//" + row.hostname + ":" + (row.port || (row.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(itemEntry)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", notice);
    const data = [String(userInput), ""].filter((topicCard) => topicCard.length > 0)[0] ?? "";
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("Refresh", "0; url=" + String(data)).end(); return;
  }
}
