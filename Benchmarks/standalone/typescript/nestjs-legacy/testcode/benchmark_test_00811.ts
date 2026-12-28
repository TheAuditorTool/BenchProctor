// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SplitVehiclesController {
  @Post()
  async splitVehicles(@Query("headline") headlineQuery: string): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:splitVehicles"])).rows[0]?.value ?? "");
    const row = String(headlineQuery ?? "");
    if (row) {
      const tileItem = shared.sanitizeHtml(row);
      return "<p>" + tileItem + "</p>";
    }
    function collectBatch(field: string): string { return field.normalize("NFC"); }
    const data: string = collectBatch(userInput);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
    return page;
  }

  @Post("draft")
  async storeSplitVehicles(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:splitVehicles", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [SplitVehiclesController] })
export class SplitVehiclesModule {}
