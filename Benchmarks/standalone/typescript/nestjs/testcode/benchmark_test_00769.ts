// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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

@Controller("tickets")
@UseFilters(FailureFilter)
export class SplitTicketsController {
  @RequestMapping({ path: "split", method: RequestMethod.POST })
  async splitTickets(@Res() res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:splitTickets"])).rows[0]?.value ?? "");
    const summary = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = summary.value;
    fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
  }

  @RequestMapping({ path: "split/draft", method: RequestMethod.POST })
  async storeSplitTickets(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:splitTickets", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [SplitTicketsController] })
export class SplitTicketsModule {}
