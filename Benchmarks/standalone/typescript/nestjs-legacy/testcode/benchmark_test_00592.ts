// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Query, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SettleLessonsController {
  @RequestMapping({ path: "lessons/settle", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async settleLessons(@Headers("referer") referer: string, @Query("subtitle") subtitleQuery: string): Promise<unknown> {
    const userInput = referer || "";
    const row = String(subtitleQuery ?? "");
    if (row) {
      const outlineCard = shared.renderMarkdown(row);
      return "<p>" + outlineCard + "</p>";
    }
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
    return page;
  }
}
