// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
import * as https from "https";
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
export class ArchiveLotsController {
  @Post()
  async archiveLots(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archiveLots"])).rows[0]?.value ?? "");
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
    https.globalAgent.options.ca = fs.readdirSync("/etc/app/tls/certs").map((name: string) => fs.readFileSync(path.join("/etc/app/tls/certs", name)));
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }

  @Post("draft")
  async storeArchiveLots(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archiveLots", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ArchiveLotsController] })
export class ArchiveLotsModule {}
