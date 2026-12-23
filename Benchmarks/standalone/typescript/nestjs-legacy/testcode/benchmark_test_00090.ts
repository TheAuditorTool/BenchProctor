// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class DetailUnitsController {
  @Post()
  async detailUnits(@Body("item") item: { value?: string }, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const block = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(block))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", block);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    fs.appendFileSync("report.csv", data + ",ok\n");
    return { status: "ok" };
  }
}

@Module({ controllers: [DetailUnitsController] })
export class DetailUnitsModule {}
