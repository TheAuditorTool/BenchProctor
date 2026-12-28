// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "benefits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishBenefitsController {
  @Post("publish")
  async publishBenefits(@Headers("referer") referer: string, @Query("note") noteQuery: string): Promise<unknown> {
    const userInput = referer || "";
    const field = String(noteQuery ?? "");
    if (field) {
      return nunjucks.renderString('<p class="note">{{ note }}</p>', { note: field });
    }
    const data = String(userInput).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
    return page;
  }
}
