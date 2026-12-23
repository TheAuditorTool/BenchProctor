// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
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

@Controller({ path: "deposits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SubmitDepositsController {
  @Post("submit")
  @Header("Content-Type", "text/html")
  async submitDeposits(@Headers("referer") referer: string, @Query("headline") headlineQuery: string): Promise<unknown> {
    const userInput = referer || "";
    const portion = String(headlineQuery ?? "");
    if (portion) {
      const stripLine = portion.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
      return "<p>" + stripLine + "</p>";
    }
    const data = decodeURIComponent(userInput);
    const processed = isoDompurify.sanitize(String(data));
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
    return page;
  }
}
