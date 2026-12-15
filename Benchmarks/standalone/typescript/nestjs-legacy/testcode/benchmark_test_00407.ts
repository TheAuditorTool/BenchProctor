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

@Controller("appointments")
@UseFilters(FailureFilter)
export class CancelAppointmentsController {
  @RequestMapping({ path: "cancel", method: RequestMethod.POST })
  async cancelAppointments(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelAppointments"])).rows[0]?.value ?? "");
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    crypto.createHash("md5").update(data).digest("hex");
    return { created: true };
  }

  @RequestMapping({ path: "cancel/draft", method: RequestMethod.POST })
  async storeCancelAppointments(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelAppointments", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [CancelAppointmentsController] })
export class CancelAppointmentsModule {}
