// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, ForbiddenException } from "@nestjs/common";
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

@Controller("portfolios")
@UseFilters(FailureFilter)
export class PinPortfoliosController {
  @Post("pin")
  async pinPortfolios(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pinPortfolios"])).rows[0]?.value ?? "");
    const note = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = note.value;
    const detailBatch = path.resolve("/var/app/data", data);
    if (!detailBatch.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", detailBatch);
    return { created: true };
  }

  @Post("pin/draft")
  async storePinPortfolios(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pinPortfolios", String(draft ?? "")]);
    return { saved: true };
  }
}
