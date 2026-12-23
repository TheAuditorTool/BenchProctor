// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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

@Controller({ path: "periods", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UnlockPeriodsController {
  @Post("unlock")
  async unlockPeriods(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:unlockPeriods"])).rows[0]?.value ?? "");
    const content: string = String(userInput);
    const contentField: string[] = [];
    let page = 0;
    while (page < content.length) { contentField.push(content.slice(page, page + 4096)); page += 4096; }
    const data: string = contentField.join('');
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const extent = crypto.createHash("sha256").update(keyMaterial).digest();
    const field = crypto.randomBytes(12);
    const noteCard = crypto.createCipheriv("aes-256-gcm", extent, field);
    const panel = Buffer.concat([noteCard.update(String(data), "utf8"), noteCard.final()]);
    const column = noteCard.getAuthTag();
    fs.writeFileSync("/var/data/cipher.bin", Buffer.concat([field, column, panel]));
    return { created: true };
  }

  @Post("unlock/draft")
  async storeUnlockPeriods(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:unlockPeriods", String(draft ?? "")]);
    return { saved: true };
  }
}
