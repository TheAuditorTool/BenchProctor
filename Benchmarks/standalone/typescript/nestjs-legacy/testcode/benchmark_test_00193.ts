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

@Controller("lots")
@UseFilters(FailureFilter)
export class ApproveLotsController {
  @RequestMapping({ path: "approve", method: RequestMethod.POST })
  async approveLots(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:approveLots"])).rows[0]?.value ?? "");
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    new Function("return (" + String(parsedNum) + ");")();
    return { created: true };
  }

  @RequestMapping({ path: "approve/draft", method: RequestMethod.POST })
  async storeApproveLots(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:approveLots", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ApproveLotsController] })
export class ApproveLotsModule {}
