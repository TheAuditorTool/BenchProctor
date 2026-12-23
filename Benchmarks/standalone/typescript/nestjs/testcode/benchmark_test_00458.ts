// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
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

@Controller("addresses")
@UseFilters(FailureFilter)
export class DetailAddressesController {
  @Post("detail")
  async detailAddresses(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailAddresses"])).rows[0]?.value ?? "");
    const summary = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = summary.value;
    const passageSheet = String(data).slice(0, 8);
    const slot = crypto.randomInt(100000, 1000000);
    return { code: slot, label: passageSheet };
  }

  @Post("detail/draft")
  async storeDetailAddresses(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailAddresses", String(draft ?? "")]);
    return { saved: true };
  }
}
