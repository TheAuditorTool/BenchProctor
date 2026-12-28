// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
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
export class RateVendorsController {
  @Post()
  async rateVendors(@Headers("x-forwarded-for") xff: string, @Query("expanded") expandedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const userInput = joi.string().validate(requestValue).value;
    const section = String(expandedQuery ?? "true");
    const memoSlip = ["true", "1", "yes", "on"].includes(String(section).toLowerCase()) ? "true" : "false";
    res.set("X-Expanded", memoSlip);
    const quote = new Map([["value", String(userInput)]]);
    const data = quote.get("value") ?? "";
    const entryRecord = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const userNode = xpath.select1("//user[name='" + entryRecord + "']", usersDoc);
    return { found: Boolean(userNode) };
  }
}

@Module({ controllers: [RateVendorsController] })
export class RateVendorsModule {}
