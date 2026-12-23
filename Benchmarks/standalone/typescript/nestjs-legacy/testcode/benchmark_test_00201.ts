// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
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
export class PublishDiscountsController {
  @RequestMapping({ path: "discounts/publish", method: RequestMethod.POST })
  async publishDiscounts(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishDiscounts"])).rows[0]?.value ?? "");
    const title = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = title.value;
    const checkedPath = path.normalize(data);
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
    return { created: true };
  }

  @RequestMapping({ path: "discounts/publish/draft", method: RequestMethod.POST })
  async storePublishDiscounts(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishDiscounts", String(draft ?? "")]);
    return { saved: true };
  }
}
