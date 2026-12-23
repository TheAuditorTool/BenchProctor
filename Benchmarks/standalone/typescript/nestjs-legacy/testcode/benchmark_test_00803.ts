// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Module, Post, Query, BadRequestException } from "@nestjs/common";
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
export class RateOrdersController {
  @Post()
  @Header("Content-Type", "text/html")
  async rateOrders(@Query("note") noteQuery: string): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateOrders"])).rows[0]?.value ?? "");
    const noteParam = String(noteQuery ?? "");
    if (noteParam) {
      const noteProcessed = shared.renderMarkdown(noteParam);
      return "<p>" + noteProcessed + "</p>";
    }
    const data = userInput != null ? userInput : '';
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
    return page;
  }

  @Post("draft")
  async storeRateOrders(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateOrders", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [RateOrdersController] })
export class RateOrdersModule {}
