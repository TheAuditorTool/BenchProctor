// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class HoldReviewsController {
  @Post()
  async holdReviews(@Headers("referer") referer: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const userInput = referer || "";
    const caption = String(captionQuery ?? "");
    if (caption) { return isoDompurify.sanitize(String(caption)); }
    const data = `${userInput}`;
    const _clean = isoDompurify.sanitize(String(data));
    const processed = _clean;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
    return page;
  }
}

@Module({ controllers: [HoldReviewsController] })
export class HoldReviewsModule {}
