// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as net from "net";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "milestones", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ShowMilestonesController {
  @Post("show")
  async showMilestones(@Body("item") item: { value?: string }, @Query("help") helpQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const slot = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let phraseExtent = "";
    try { const title = new URL(String(slot)); phraseExtent = title.protocol + "//" + title.hostname + ":" + (title.port || (title.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(phraseExtent)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", slot);
    net.connect(80, new URL(String(userInput)).hostname);
    return { created: true };
  }
}
