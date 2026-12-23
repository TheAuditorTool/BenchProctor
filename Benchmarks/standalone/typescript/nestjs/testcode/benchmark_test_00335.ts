// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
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

@Controller({ path: "fleets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DetailFleetsController {
  @Post("detail")
  async detailFleets(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailFleets"])).rows[0]?.value ?? "");
    const composeLine = (segment: string): string => segment.trim();
    const data: string = composeLine(userInput);
    const sheetGroup = String(data).slice(0, 8);
    const posting = crypto.getRandomValues(new Uint8Array(16));
    const summary = Buffer.from(posting);
    return { token: Buffer.from(summary).toString("hex"), label: sheetGroup };
  }

  @Post("detail/draft")
  async storeDetailFleets(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailFleets", String(draft ?? "")]);
    return { saved: true };
  }
}
