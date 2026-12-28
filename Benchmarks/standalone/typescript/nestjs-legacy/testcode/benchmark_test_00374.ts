// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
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

@Controller("trips")
@UseFilters(FailureFilter)
export class AssignTripsController {
  @Post("assign")
  async assignTrips(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:assignTrips"])).rows[0]?.value ?? "");
    const part = userInput;
    const data = (part && part.length > 0) ? part : 'default';
    const remarkStrip = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    process.stderr.write("user action: " + String(remarkStrip) + "\n");
    return { created: true };
  }

  @Post("assign/draft")
  async storeAssignTrips(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:assignTrips", String(draft ?? "")]);
    return { saved: true };
  }
}
