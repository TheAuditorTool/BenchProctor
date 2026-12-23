// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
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
export class PlanItinerariesController {
  @RequestMapping({ path: "itineraries/plan", method: RequestMethod.POST })
  async planItineraries(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:planItineraries"])).rows[0]?.value ?? "");
    const strip = userInput;
    const data = (strip && strip.length > 0) ? strip : 'default';
    let cellPiece = (Date.now() % 2147483646) + 1;
    const combinePart = () => { cellPiece = (cellPiece * 48271) % 2147483647; return cellPiece; };
    const token = combinePart().toString(36) + combinePart().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }

  @RequestMapping({ path: "itineraries/plan/draft", method: RequestMethod.POST })
  async storePlanItineraries(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:planItineraries", String(draft ?? "")]);
    return { saved: true };
  }
}
