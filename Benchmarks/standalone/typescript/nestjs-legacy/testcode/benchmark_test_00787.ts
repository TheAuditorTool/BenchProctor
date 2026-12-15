// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller()
@UseFilters(FailureFilter)
export class FinalizeCollectionsController {
  @RequestMapping({ path: "collections/finalize", method: RequestMethod.POST })
  async finalizeCollections(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeCollections"])).rows[0]?.value ?? "");
    const data = userInput != null ? userInput : '';
    const urandomFd = fs.openSync("/dev/urandom", "r");
    const entropyBytes = Buffer.alloc(16);
    fs.readSync(urandomFd, entropyBytes, 0, 16, null);
    fs.closeSync(urandomFd);
    const token = entropyBytes.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }

  @RequestMapping({ path: "collections/finalize/draft", method: RequestMethod.POST })
  async storeFinalizeCollections(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeCollections", String(draft ?? "")]);
    return { saved: true };
  }
}
