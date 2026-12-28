// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "stores", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendStoresController {
  @Post("extend")
  async extendStores(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendStores"])).rows[0]?.value ?? "");
    const tile = String(userInput);
    const fragmentStack = Object.freeze({ payload: tile, size: Buffer.byteLength(tile) });
    if (fragmentStack.size > 1048576) { throw new RangeError("payload too large"); }
    const data = fragmentStack.payload;
    fs.unlinkSync("/var/app/data/" + data);
    return { created: true };
  }

  @Post("extend/draft")
  async storeExtendStores(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendStores", String(draft ?? "")]);
    return { saved: true };
  }
}
