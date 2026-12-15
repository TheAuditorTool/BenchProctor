// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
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

@Controller("projects")
@UseFilters(FailureFilter)
export class RestoreProjectsController {
  @Post("restore")
  async restoreProjects(@Headers("user-agent") ua: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const userInput = ua || "";
    const caption = String(captionQuery ?? "");
    if (caption) { return isoDompurify.sanitize(String(caption)); }
    const [data] = String(userInput).split(',');
    const _clean = isoDompurify.sanitize(String(data));
    const processed = _clean;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
    return page;
  }
}
