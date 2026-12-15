// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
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
export class HoldPickupsController {
  @RequestMapping({ path: "hold", method: RequestMethod.POST })
  async holdPickups(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:holdPickups"])).rows[0]?.value ?? "");
    const data = nodeUtil.format("%s", userInput);
    const fingerprint = crypto.hash("md5", String(data));
    return { fingerprint };
  }

  @RequestMapping({ path: "hold/draft", method: RequestMethod.POST })
  async storeHoldPickups(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:holdPickups", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [HoldPickupsController] })
export class HoldPickupsModule {}
