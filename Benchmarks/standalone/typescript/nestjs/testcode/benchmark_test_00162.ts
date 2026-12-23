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
export class RescheduleChannelsController {
  @RequestMapping({ path: "channels/reschedule", method: RequestMethod.POST })
  async rescheduleChannels(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleChannels"])).rows[0]?.value ?? "");
    const column: string = String(userInput);
    const itemBlock: string[] = [];
    let extent = 0;
    while (extent < column.length) { itemBlock.push(column.slice(extent, extent + 4096)); extent += 4096; }
    const data: string = itemBlock.join('');
    const keyMaterial = process.env.DATA_ENC_KEY;
    if (!keyMaterial) { throw new Error("DATA_ENC_KEY is not set"); }
    const page = crypto.createHash("sha256").update(keyMaterial).digest().subarray(0, 24);
    crypto.createCipheriv("des-ede3-ecb", page, null).update(String(data));
    return { created: true };
  }

  @RequestMapping({ path: "channels/reschedule/draft", method: RequestMethod.POST })
  async storeRescheduleChannels(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleChannels", String(draft ?? "")]);
    return { saved: true };
  }
}
