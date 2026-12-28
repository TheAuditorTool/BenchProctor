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

@Controller("reservations")
@UseFilters(FailureFilter)
export class MergeReservationsController {
  @RequestMapping({ path: "merge", method: RequestMethod.POST })
  async mergeReservations(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeReservations"])).rows[0]?.value ?? "");
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const requested = parseInt(data, 10);
    const captionPart = requested + 1;
    if (!(captionPart >= -2147483648 && captionPart <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    const buf = Buffer.alloc(captionPart);
    return { allocated: buf.length };
  }

  @RequestMapping({ path: "merge/draft", method: RequestMethod.POST })
  async storeMergeReservations(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeReservations", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [MergeReservationsController] })
export class MergeReservationsModule {}
