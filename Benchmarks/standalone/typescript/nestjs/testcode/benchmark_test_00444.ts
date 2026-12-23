// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("rosters")
@UseFilters(FailureFilter)
export class PriceRostersController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  async priceRosters(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceRosters"])).rows[0]?.value ?? "");
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (runtimeError) { data = userInput; }
    const quantities = String(data).split(",").map(Number);
    const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
    return { total };
  }

  @RequestMapping({ path: "price/draft", method: RequestMethod.POST })
  async storePriceRosters(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceRosters", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [PriceRostersController] })
export class PriceRostersModule {}
