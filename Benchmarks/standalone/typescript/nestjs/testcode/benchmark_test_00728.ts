// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller("venues")
@UseFilters(FailureFilter)
export class SummarizeVenuesController {
  @Post("summarize")
  async summarizeVenues(@Headers("origin") origin: string, @Query("widget") widgetQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const remark = String(widgetQuery ?? "account");
    const contentSlip = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const extent = contentSlip.get(String(remark));
    if (extent === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Widget", extent);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const section = String(data);
    if (!section.startsWith("/") || section.startsWith("//") || section.includes("\\") || /[\x00-\x20]/.test(section)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("Refresh", "0; url=" + String(section)).end(); return;
  }
}
