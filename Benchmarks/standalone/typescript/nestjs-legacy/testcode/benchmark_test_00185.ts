// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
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
export class CloseWarehousesController {
  @RequestMapping({ path: "warehouses/close", method: RequestMethod.POST })
  async closeWarehouses(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:closeWarehouses"])).rows[0]?.value ?? "");
    const data = `${userInput}`;
    const entropyArray = crypto.getRandomValues(new Uint8Array(16));
    const entropyBytes = Buffer.from(entropyArray);
    const token = entropyBytes.toString("hex");
    return { token, label: String(data) };
  }

  @RequestMapping({ path: "warehouses/close/draft", method: RequestMethod.POST })
  async storeCloseWarehouses(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:closeWarehouses", String(draft ?? "")]);
    return { saved: true };
  }
}
