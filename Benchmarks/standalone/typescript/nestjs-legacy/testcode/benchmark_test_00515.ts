// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class CreateReservationsController {
  @Post()
  async createReservations(@Body("field") field: string, @Query("page") pageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const pageParam = String(pageQuery ?? "1");
    const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
    if (!_pageParsed.success) { throw new BadRequestException({ error: "invalid page" }); }
    const pageNumber = _pageParsed.data;
    res.set("X-Page", pageNumber);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(data));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const processed = _parsed.data;
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(processed) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [CreateReservationsController] })
export class CreateReservationsModule {}
