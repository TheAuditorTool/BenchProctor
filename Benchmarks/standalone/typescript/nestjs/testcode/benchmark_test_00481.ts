// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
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
export class ConfirmTripsController {
  @Post("confirm")
  async confirmTrips(@Req() req: Request): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmTrips"])).rows[0]?.value ?? "");
    const data = String(userInput).split(",").map((part) => part.trim()).join(",");
    req.app.set("announcement", String(data));
    return { created: true };
  }

  @Post("confirm/draft")
  async storeConfirmTrips(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmTrips", String(draft ?? "")]);
    return { saved: true };
  }
}
