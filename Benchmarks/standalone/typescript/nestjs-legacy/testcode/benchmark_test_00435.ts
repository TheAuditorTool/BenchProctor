// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, NotFoundException } from "@nestjs/common";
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

@Controller("benefits")
@UseFilters(FailureFilter)
export class RateBenefitsController {
  @RequestMapping({ path: "rate", method: RequestMethod.POST })
  async rateBenefits(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateBenefits"])).rows[0]?.value ?? "");
    const fragment = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = fragment.value;
    const segmentUnit = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
    const sentence = segmentUnit.get(String(data));
    if (sentence) {
      const { quota: remarkField } = sentence;
      return { quota: remarkField };
    } else { throw new NotFoundException({ error: "unknown plan" }); }
  }

  @RequestMapping({ path: "rate/draft", method: RequestMethod.POST })
  async storeRateBenefits(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateBenefits", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [RateBenefitsController] })
export class RateBenefitsModule {}
