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

@Controller("appointments")
@UseFilters(FailureFilter)
export class ReserveAppointmentsController {
  @RequestMapping({ path: "reserve", method: RequestMethod.POST })
  async reserveAppointments(@Res() res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reserveAppointments"])).rows[0]?.value ?? "");
    const data = `${userInput}`;
    res.status(302).set("Location", String(data)).end(); return;
  }

  @RequestMapping({ path: "reserve/draft", method: RequestMethod.POST })
  async storeReserveAppointments(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reserveAppointments", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ReserveAppointmentsController] })
export class ReserveAppointmentsModule {}
