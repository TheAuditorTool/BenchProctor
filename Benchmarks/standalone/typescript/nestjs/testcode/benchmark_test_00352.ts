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

@Controller("subscriptions")
@UseFilters(FailureFilter)
export class PublishSubscriptionsController {
  @Post("publish")
  async publishSubscriptions(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishSubscriptions"])).rows[0]?.value ?? "");
    const subject: string[] = [];
    const restatePart = (chunkPanel: string): void => { subject.push(chunkPanel); };
    String(userInput).split("\n").forEach(restatePart);
    const data: string = subject.join("\n");
    const keyLength = crypto.getCipherInfo(String(data))?.keyLength ?? 0;
    return { keyLength };
  }

  @Post("publish/draft")
  async storePublishSubscriptions(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishSubscriptions", String(draft ?? "")]);
    return { saved: true };
  }
}
