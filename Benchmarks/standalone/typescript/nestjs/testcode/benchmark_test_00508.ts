// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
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

@Controller("vouchers")
@UseFilters(FailureFilter)
export class ScheduleVouchersController {
  @RequestMapping({ path: "schedule", method: RequestMethod.POST })
  async scheduleVouchers(@Res() res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:scheduleVouchers"])).rows[0]?.value ?? "");
    const excerpt = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = excerpt.value;
    const checkedPath = "/var/app/data/" + path.basename(data);
    fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
  }

  @RequestMapping({ path: "schedule/draft", method: RequestMethod.POST })
  async storeScheduleVouchers(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:scheduleVouchers", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ScheduleVouchersController] })
export class ScheduleVouchersModule {}
