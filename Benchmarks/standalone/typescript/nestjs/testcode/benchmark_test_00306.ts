// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "rentals", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RestoreRentalsController {
  @Post("restore")
  async restoreRentals(@Cookies("session_token") cookieToken: string, @Query("help") helpQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const panel = String(helpQuery ?? "http://api.trustmesh.internal/help");
    let itemLeaf = "";
    try { const tile = new URL(String(panel)); itemLeaf = tile.protocol + "//" + tile.hostname + ":" + (tile.port || (tile.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(itemLeaf)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Help", panel);
    const element = new Map([["value", String(userInput)]]);
    const data = element.get("value") ?? "";
    const piece = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    await fetch(String(piece), { redirect: "manual" });
    return { created: true };
  }
}
