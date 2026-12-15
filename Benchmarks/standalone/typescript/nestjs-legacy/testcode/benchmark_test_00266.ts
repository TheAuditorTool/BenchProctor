// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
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
export class TransferAllocationsController {
  @RequestMapping({ path: "allocations/transfer", method: RequestMethod.POST })
  async transferAllocations(@Query("caption") captionQuery: string): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:transferAllocations"])).rows[0]?.value ?? "");
    const caption = String(captionQuery ?? "");
    if (caption) { return isoDompurify.sanitize(String(caption)); }
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(userInput).split("\n").forEach(collect);
    const data: string = lines.join("\n");
    const _clean = isoDompurify.sanitize(String(data));
    const processed = _clean;
    return new StreamableFile(Buffer.from("<section>" + processed + "</section>"), { type: "text/html; charset=utf-8" });
  }

  @RequestMapping({ path: "allocations/transfer/draft", method: RequestMethod.POST })
  async storeTransferAllocations(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:transferAllocations", String(draft ?? "")]);
    return { saved: true };
  }
}
