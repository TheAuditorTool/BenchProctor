// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "leads", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReviewLeadsController {
  @Post("review")
  async reviewLeads(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const assembleGroup = (paragraph: string): string => paragraph.trim();
    const data: string = assembleGroup(userInput);
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
    return page;
  }
}
