// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class ActivateSurveysController {
  @RequestMapping({ path: "surveys/activate", method: RequestMethod.POST })
  async activateSurveys(@Headers("accept") accept: string, @Query("page") pageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const pageParam = String(pageQuery ?? "1");
    const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
    if (!_pageParsed.success) { throw new BadRequestException({ error: "invalid page" }); }
    const pageNumber = _pageParsed.data;
    res.set("X-Page", pageNumber);
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(data));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const processed = _parsed.data;
    const cell = String(processed);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}
