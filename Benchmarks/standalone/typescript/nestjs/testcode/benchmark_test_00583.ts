// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";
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

@Controller()
@UseFilters(FailureFilter)
export class ConfirmDeliveriesController {
  @RequestMapping({ path: "deliveries/confirm", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async confirmDeliveries(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:confirmDeliveries"])).rows[0]?.value ?? "");
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
    return page;
  }

  @RequestMapping({ path: "deliveries/confirm/draft", method: RequestMethod.POST })
  async storeConfirmDeliveries(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:confirmDeliveries", String(draft ?? "")]);
    return { saved: true };
  }
}
