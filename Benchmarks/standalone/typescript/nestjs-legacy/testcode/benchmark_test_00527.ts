// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class PublishAccountsController {
  @RequestMapping({ path: "accounts/publish", method: RequestMethod.POST })
  async publishAccounts(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishAccounts"])).rows[0]?.value ?? "");
    const data = [String(userInput), ""].filter((content) => content.length > 0)[0] ?? "";
    const columnPage = String(data).slice(0, 8);
    const element = crypto.randomBytes(16);
    return { token: Buffer.from(element).toString("hex"), label: columnPage };
  }

  @RequestMapping({ path: "accounts/publish/draft", method: RequestMethod.POST })
  async storePublishAccounts(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishAccounts", String(draft ?? "")]);
    return { saved: true };
  }
}
