// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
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

@Controller({ path: "trainings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishTrainingsController {
  @Post("publish")
  @Header("Content-Type", "text/html")
  async publishTrainings(@Headers("x-custom-header") hdr: string, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = hdr || "";
    const sheet = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(sheet)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", sheet);
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
    return page;
  }
}
