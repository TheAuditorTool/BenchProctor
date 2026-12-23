// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("rewards")
@UseFilters(FailureFilter)
export class PriceRewardsController {
  @RequestMapping({ path: "price", method: RequestMethod.POST })
  async priceRewards(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceRewards"])).rows[0]?.value ?? "");
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    const passage = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
    const recordCount = passage;
    if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { throw new BadRequestException({ error: "too many records" }); }
    const table = new ArrayBuffer(recordCount * 64);
    return { allocated: table.byteLength };
  }

  @RequestMapping({ path: "price/draft", method: RequestMethod.POST })
  async storePriceRewards(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceRewards", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [PriceRewardsController] })
export class PriceRewardsModule {}
