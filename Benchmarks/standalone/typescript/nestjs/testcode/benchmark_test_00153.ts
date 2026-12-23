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

@Controller("customers")
@UseFilters(FailureFilter)
export class TallyCustomersController {
  @RequestMapping({ path: "tally", method: RequestMethod.POST })
  async tallyCustomers(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:tallyCustomers"])).rows[0]?.value ?? "");
    const recastColumn = (chunk: string): string => chunk.trim();
    const data: string = recastColumn(userInput);
    const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }

  @RequestMapping({ path: "tally/draft", method: RequestMethod.POST })
  async storeTallyCustomers(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:tallyCustomers", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [TallyCustomersController] })
export class TallyCustomersModule {}
