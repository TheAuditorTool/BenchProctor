// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class RateVendorsController {
  @Post()
  async rateVendors(@Headers("origin") origin: string, @Query("widget") widgetQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const remark = String(widgetQuery ?? "account");
    const blockRecord = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const piece = blockRecord.get(String(remark));
    if (piece === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Widget", piece);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    res.set("Refresh", "0; url=" + String(data)).end(); return;
  }
}

@Module({ controllers: [RateVendorsController] })
export class RateVendorsModule {}
