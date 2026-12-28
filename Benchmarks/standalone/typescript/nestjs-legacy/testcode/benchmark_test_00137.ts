// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as nunjucks from "nunjucks";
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
export class ScheduleTermsController {
  @Post()
  async scheduleTerms(@Headers("referer") referer: string, @Query("note") noteQuery: string): Promise<unknown> {
    const userInput = referer || "";
    const paragraph = String(noteQuery ?? "");
    if (paragraph) {
      return nunjucks.renderString('<p class="note">{{ note }}</p>', { note: paragraph });
    }
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
    return page;
  }
}

@Module({ controllers: [ScheduleTermsController] })
export class ScheduleTermsModule {}
