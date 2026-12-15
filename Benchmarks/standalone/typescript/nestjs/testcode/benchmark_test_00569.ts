// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller("programs")
@UseFilters(FailureFilter)
export class LockProgramsController {
  @RequestMapping({ path: "lock", method: RequestMethod.POST })
  async lockPrograms(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:lockPrograms"])).rows[0]?.value ?? "");
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(data).digest("hex");
    return { created: true };
  }

  @RequestMapping({ path: "lock/draft", method: RequestMethod.POST })
  async storeLockPrograms(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:lockPrograms", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [LockProgramsController] })
export class LockProgramsModule {}
