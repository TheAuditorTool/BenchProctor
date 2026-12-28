// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller("quotes")
@UseFilters(FailureFilter)
export class NotifyQuotesController {
  @RequestMapping({ path: "notify", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async notifyQuotes(@Headers("referer") referer: string, @Query("subtitle") subtitleQuery: string): Promise<unknown> {
    const userInput = referer || "";
    const memo = String(subtitleQuery ?? "");
    if (memo) {
      const fragmentBlock = shared.renderMarkdown(memo);
      return "<p>" + fragmentBlock + "</p>";
    }
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
    return page;
  }
}

@Module({ controllers: [NotifyQuotesController] })
export class NotifyQuotesModule {}
