// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller("carriers")
@UseFilters(FailureFilter)
export class ScheduleCarriersController {
  @Post("schedule")
  async scheduleCarriers(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const section: string[] = [];
    for (const passageStrip of String(userInput).split(',')) { if (passageStrip !== '') { section.push(passageStrip); } }
    const data: string = section.join(',');
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(data)) + '">';
  }
}
