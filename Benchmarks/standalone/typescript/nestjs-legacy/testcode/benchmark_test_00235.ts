// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Post, Query, Scope } from "@nestjs/common";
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

@Controller({ path: "estimates", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ScheduleEstimatesController {
  @Post("schedule")
  @Header("Content-Type", "text/html")
  async scheduleEstimates(@Headers("x-forwarded-for") xff: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const userInput = xff || "";
    const caption = String(captionQuery ?? "");
    if (caption) { return shared.renderMarkdown(caption); }
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const processed = shared.renderMarkdown(data);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
    return page;
  }
}
