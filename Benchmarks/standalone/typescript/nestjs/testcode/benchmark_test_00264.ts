// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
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
export class PlanBadgesController {
  @RequestMapping({ path: "badges/plan", method: RequestMethod.POST })
  async planBadges(@Cookies("session_token") cookieToken: string, @Query("help") helpQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const panel = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let headingStack = "";
    try { const tile = new URL(String(panel)); headingStack = tile.protocol + "//" + tile.hostname + ":" + (tile.port || (tile.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(headingStack)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", panel);
    const element = new Map([["value", String(userInput)]]);
    const data = element.get("value") ?? "";
    await fetch(String(data), { redirect: "manual" });
    return { created: true };
  }
}
