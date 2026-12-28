// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Scope } from "@nestjs/common";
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

@Controller({ path: "agreements", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TrackAgreementsController {
  @Post("track")
  async trackAgreements(@Headers("x-custom-header") hdr: string, @Query("subtitle") subtitleQuery: string): Promise<unknown> {
    const userInput = hdr || "";
    const subtitleParam = String(subtitleQuery ?? "");
    if (subtitleParam) {
      const subtitleProcessed = isoDompurify.sanitize(String(subtitleParam));
      return "<p>" + subtitleProcessed + "</p>";
    }
    const data = userInput != null ? userInput : '';
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
    return page;
  }
}
