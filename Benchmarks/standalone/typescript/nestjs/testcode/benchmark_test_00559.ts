// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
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
export class ArchiveBookingsController {
  @Post()
  async archiveBookings(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archiveBookings"])).rows[0]?.value ?? "");
    const block = String(userInput);
    const summarySlip = Object.freeze({ payload: block, size: Buffer.byteLength(block) });
    if (summarySlip.size > 1048576) { throw new RangeError("payload too large"); }
    const data = summarySlip.payload;
    const topic = path.resolve("/var/app/data", data);
    if (!topic.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(topic);
    return { created: true };
  }

  @Post("draft")
  async storeArchiveBookings(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archiveBookings", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ArchiveBookingsController] })
export class ArchiveBookingsModule {}
