// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class ReopenProposalsController {
  @RequestMapping({ path: "proposals/reopen/:id", method: RequestMethod.POST })
  async reopenProposals(@Param("id") pathId: string, @Query("help") helpQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const field = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let quoteLine = "";
    try { const card = new URL(String(field)); quoteLine = card.protocol + "//" + card.hostname + ":" + (card.port || (card.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(quoteLine)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", field);
    const data = nodeUtil.format("%s", userInput);
    res.set("Refresh", "0; url=" + String(data)).end(); return;
  }
}
