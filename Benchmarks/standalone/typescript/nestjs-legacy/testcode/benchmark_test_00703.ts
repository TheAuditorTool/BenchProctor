// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("claims")
@UseFilters(FailureFilter)
export class PauseClaimsController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseClaims(@Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:pauseClaims"])).rows[0]?.value ?? "");
    const data = String(userInput).split(/[ \t]+/).join(" ");
    res.cookie("__Secure-token", data, { secure: true, httpOnly: true, sameSite: "strict" });
    return { created: true };
  }

  @RequestMapping({ path: "pause/draft", method: RequestMethod.POST })
  async storePauseClaims(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:pauseClaims", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [PauseClaimsController] })
export class PauseClaimsModule {}
