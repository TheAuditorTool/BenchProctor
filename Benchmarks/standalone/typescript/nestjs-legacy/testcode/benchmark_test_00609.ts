// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller("allocations")
@UseFilters(FailureFilter)
export class TallyAllocationsController {
  @Post("tally")
  async tallyAllocations(@Headers("x-custom-header") hdr: string, @Query("parent") parentQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const row = String(parentQuery ?? "/orders");
    const tileExtent = String(row);
    if (!tileExtent.startsWith("/") || tileExtent.startsWith("//") || tileExtent.includes("\\") || /[\x00-\x20]/.test(tileExtent)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Parent", tileExtent);
    const segment = String(userInput);
    let data;
    switch (segment.startsWith('{') ? 'json' : 'text') {
      case 'json': data = segment.normalize('NFC'); break;
      default: data = segment; break;
    }
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(data)) + '">';
  }
}
