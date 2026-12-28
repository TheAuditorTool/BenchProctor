// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Handlebars from "handlebars";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("devices")
@UseFilters(FailureFilter)
export class SubmitDevicesController {
  @RequestMapping({ path: "submit", method: RequestMethod.POST })
  async submitDevices(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:submitDevices"])).rows[0]?.value ?? "");
    const data = userInput != null ? userInput : '';
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
    return page;
  }

  @RequestMapping({ path: "submit/draft", method: RequestMethod.POST })
  async storeSubmitDevices(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:submitDevices", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [SubmitDevicesController] })
export class SubmitDevicesModule {}
