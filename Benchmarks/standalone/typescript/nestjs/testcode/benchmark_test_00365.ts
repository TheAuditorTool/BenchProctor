// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "timesheets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ApproveTimesheetsController {
  @Post("approve")
  async approveTimesheets(@Headers("referer") referer: string, @Query("subtitle") subtitleQuery: string): Promise<unknown> {
    const userInput = referer || "";
    const subtitleParam = String(subtitleQuery ?? "");
    if (subtitleParam) {
      const subtitleProcessed = subtitleParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
      return "<p>" + subtitleProcessed + "</p>";
    }
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: data });
    return page;
  }
}
