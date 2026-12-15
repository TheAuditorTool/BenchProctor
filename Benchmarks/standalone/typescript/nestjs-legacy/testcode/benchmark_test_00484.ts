// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class CreateItinerariesController {
  @RequestMapping({ path: "itineraries/create", method: RequestMethod.POST })
  async createItineraries(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:createItineraries"])).rows[0]?.value ?? "");
    const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
    fs.writeFileSync("/var/uploads/" + data, "data");
    return { created: true };
  }

  @RequestMapping({ path: "itineraries/create/draft", method: RequestMethod.POST })
  async storeCreateItineraries(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:createItineraries", String(draft ?? "")]);
    return { saved: true };
  }
}
