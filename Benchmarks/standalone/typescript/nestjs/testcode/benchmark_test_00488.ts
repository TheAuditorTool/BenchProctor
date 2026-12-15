// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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

@Controller("positions")
@UseFilters(FailureFilter)
export class SchedulePositionsController {
  @RequestMapping({ path: "schedule", method: RequestMethod.POST })
  async schedulePositions(@Req() req: Request): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:schedulePositions"])).rows[0]?.value ?? "");
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const ownedRecords: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const position = String(data).trim();
    if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { throw new ForbiddenException({error:"forbidden"}); }
    const processed = String(ownedRecords[Number(position)]);
    const recordId = Number.parseInt(String(processed), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }

  @RequestMapping({ path: "schedule/draft", method: RequestMethod.POST })
  async storeSchedulePositions(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:schedulePositions", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [SchedulePositionsController] })
export class SchedulePositionsModule {}
