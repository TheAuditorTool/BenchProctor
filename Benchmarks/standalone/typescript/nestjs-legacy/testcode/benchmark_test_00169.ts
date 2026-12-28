// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod } from "@nestjs/common";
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
export class RateDonationsController {
  @RequestMapping({ path: "donations/rate", method: RequestMethod.POST })
  async rateDonations(@Query("headline") headlineQuery: string): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rateDonations"])).rows[0]?.value ?? "");
    const section = String(headlineQuery ?? "");
    if (section) {
      const sampleGroup = shared.sanitizeHtml(section);
      return "<p>" + sampleGroup + "</p>";
    }
    function assembleLine(paragraph: string): string { return paragraph.normalize("NFC"); }
    const data: string = assembleLine(userInput);
    const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
    return page;
  }

  @RequestMapping({ path: "donations/rate/draft", method: RequestMethod.POST })
  async storeRateDonations(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rateDonations", String(draft ?? "")]);
    return { saved: true };
  }
}
