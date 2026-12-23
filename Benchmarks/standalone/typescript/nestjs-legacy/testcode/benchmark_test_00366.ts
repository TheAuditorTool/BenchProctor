// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";
import * as stream from "node:stream";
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
export class ListTripsController {
  @Post()
  async listTrips(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listTrips"])).rows[0]?.value ?? "");
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const strip = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
    const streamIv = crypto.randomBytes(8);
    fs.writeFileSync("/var/data/cipher.iv", streamIv);
    stream.pipeline(stream.Readable.from([String(userInput)]), crypto.createCipheriv("des-ede3-cbc", strip, streamIv), fs.createWriteStream("/var/data/cipher.bin"), (err: Error | null) => { if (err) console.error("encryption failed", err); });
    return { created: true };
  }

  @Post("draft")
  async storeListTrips(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listTrips", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ListTripsController] })
export class ListTripsModule {}
