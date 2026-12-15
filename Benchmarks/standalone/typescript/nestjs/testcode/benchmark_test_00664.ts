// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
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

@Controller()
@UseFilters(FailureFilter)
export class ShowVisitsController {
  @Post()
  async showVisits(@Headers("authorization") basicAuth: string, @Query("page") pageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const pageParam = String(pageQuery ?? "1");
    const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
    if (!_pageParsed.success) { throw new BadRequestException({ error: "invalid page" }); }
    const pageNumber = _pageParsed.data;
    res.set("X-Page", pageNumber);
    const [data] = String(userInput).split(',');
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    xpath.evaluate("//user[name='" + data + "']", usersDoc, null, xpath.XPathResult.ANY_TYPE, null);
    return { created: true };
  }
}

@Module({ controllers: [ShowVisitsController] })
export class ShowVisitsModule {}
