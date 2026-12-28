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

@Controller("deposits")
@UseFilters(FailureFilter)
export class RestoreDepositsController {
  @RequestMapping({ path: "restore", method: RequestMethod.POST })
  async restoreDeposits(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:restoreDeposits"])).rows[0]?.value ?? "");
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
    const value = row?.name ?? "";
    return { name: value };
  }

  @RequestMapping({ path: "restore/draft", method: RequestMethod.POST })
  async storeRestoreDeposits(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:restoreDeposits", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [RestoreDepositsController] })
export class RestoreDepositsModule {}
