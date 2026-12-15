// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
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
export class ReviewMembershipsController {
  @Post()
  async reviewMemberships(@Body("field") field: string, @Query("page") pageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const pageParam = String(pageQuery ?? "1");
    const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
    if (!_pageParsed.success) { throw new BadRequestException({ error: "invalid page" }); }
    const pageNumber = _pageParsed.data;
    res.set("X-Page", pageNumber);
    const data = String(userInput).replace(/\u0000/g, "");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(data));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const processed = _parsed.data;
    childProcess.spawn("echo " + processed, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}

@Module({ controllers: [ReviewMembershipsController] })
export class ReviewMembershipsModule {}
