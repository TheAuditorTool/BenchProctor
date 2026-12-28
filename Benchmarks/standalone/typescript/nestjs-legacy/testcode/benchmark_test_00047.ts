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
export class ApproveContractsController {
  @RequestMapping({ path: "contracts/approve", method: RequestMethod.POST })
  async approveContracts(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:approveContracts"])).rows[0]?.value ?? "");
    const chunk: string[] = [];
    chunk.push(String(userInput));
    const data = chunk.join("");
    const paragraphSlip = crypto.getCipherInfo(String(data))!.keyLength;
    return { keyLength: paragraphSlip };
  }

  @RequestMapping({ path: "contracts/approve/draft", method: RequestMethod.POST })
  async storeApproveContracts(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:approveContracts", String(draft ?? "")]);
    return { saved: true };
  }
}
