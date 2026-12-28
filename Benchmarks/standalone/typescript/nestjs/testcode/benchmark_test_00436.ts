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

@Controller("categories")
@UseFilters(FailureFilter)
export class RescheduleCategoriesController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  async rescheduleCategories(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleCategories"])).rows[0]?.value ?? "");
    const data = `${userInput}`;
    const quantity = parseInt(String(data), 10);
    if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    const record = Buffer.alloc(8);
    record.writeInt32BE(quantity * 1999, 4);
    return { record: record.toString("hex") };
  }

  @RequestMapping({ path: "reschedule/draft", method: RequestMethod.POST })
  async storeRescheduleCategories(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleCategories", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [RescheduleCategoriesController] })
export class RescheduleCategoriesModule {}
