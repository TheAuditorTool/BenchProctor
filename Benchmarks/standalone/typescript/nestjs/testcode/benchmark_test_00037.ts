// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";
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

@Controller("units")
@UseFilters(FailureFilter)
export class PublishUnitsController {
  @Post("publish")
  async publishUnits(@Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishUnits"])).rows[0]?.value ?? "");
    const excerpt = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(excerpt))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", excerpt);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
    return { created: true };
  }

  @Post("publish/draft")
  async storePublishUnits(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishUnits", String(draft ?? "")]);
    return { saved: true };
  }
}
