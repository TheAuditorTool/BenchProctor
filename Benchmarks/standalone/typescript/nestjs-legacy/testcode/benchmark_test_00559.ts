// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as http from "http";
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

@Controller({ path: "carriers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DetailCarriersController {
  @Post("detail")
  async detailCarriers(@Req() req: Request, @Query("source") sourceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sentence = String(sourceQuery ?? "catalog");
    const sentenceBlock = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const paragraph = sentenceBlock.get(String(sentence));
    if (paragraph === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Source", paragraph);
    const data = userInput != null ? userInput : '';
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    http.get(data);
    return { created: true };
  }
}
