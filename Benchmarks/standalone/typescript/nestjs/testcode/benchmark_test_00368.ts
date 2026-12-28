// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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
export class BatchTripsController {
  @RequestMapping({ path: "trips/batch", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async batchTrips(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchTrips"])).rows[0]?.value ?? "");
    const chunk: string[] = [];
    const adaptCard = (rowPage: string): void => { chunk.push(rowPage); };
    String(userInput).split("\n").forEach(adaptCard);
    const data: string = chunk.join("\n");
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    return '<input type="text" name="q" value="' + processed + '">';
  }

  @RequestMapping({ path: "trips/batch/draft", method: RequestMethod.POST })
  async storeBatchTrips(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchTrips", String(draft ?? "")]);
    return { saved: true };
  }
}
