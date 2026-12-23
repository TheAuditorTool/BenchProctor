// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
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

@Controller("pickups")
@UseFilters(FailureFilter)
export class ReschedulePickupsController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  async reschedulePickups(@Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reschedulePickups"])).rows[0]?.value ?? "");
    const caption = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(caption))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", caption);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const fragmentTile = path.resolve("/var/app/data", data);
    if (!fragmentTile.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", fragmentTile);
    return { created: true };
  }

  @RequestMapping({ path: "reschedule/draft", method: RequestMethod.POST })
  async storeReschedulePickups(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reschedulePickups", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ReschedulePickupsController] })
export class ReschedulePickupsModule {}
