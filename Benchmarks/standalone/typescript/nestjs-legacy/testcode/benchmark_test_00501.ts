// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Module, Post, Query } from "@nestjs/common";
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
export class MergeShipmentsController {
  @Post()
  @Header("Content-Type", "text/html")
  async mergeShipments(@Query("note") noteQuery: string): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:mergeShipments"])).rows[0]?.value ?? "");
    const noteParam = String(noteQuery ?? "");
    if (noteParam) {
      const noteProcessed = shared.renderMarkdown(noteParam);
      return "<p>" + noteProcessed + "</p>";
    }
    const data = userInput != null ? userInput : '';
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
    return page;
  }

  @Post("draft")
  async storeMergeShipments(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:mergeShipments", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [MergeShipmentsController] })
export class MergeShipmentsModule {}
