// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Redirect, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("venues")
@UseFilters(FailureFilter)
export class ShowVenuesController {
  @RequestMapping({ path: "show", method: RequestMethod.POST })
  @Redirect()
  async showVenues(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:showVenues"])).rows[0]?.value ?? "");
    const chunks: string[] = [];
    chunks.push(String(userInput));
    const data = chunks.join("");
    return { url: data };
  }

  @RequestMapping({ path: "show/draft", method: RequestMethod.POST })
  async storeShowVenues(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:showVenues", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ShowVenuesController] })
export class ShowVenuesModule {}
