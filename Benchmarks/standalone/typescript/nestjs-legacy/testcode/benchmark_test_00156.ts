// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, StreamableFile } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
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

@Controller("menus")
@UseFilters(FailureFilter)
export class RateMenusController {
  @Post("rate")
  async rateMenus(@Headers("referer") referer: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const userInput = referer || "";
    const caption = String(captionQuery ?? "");
    if (caption) { return isoDompurify.sanitize(String(marked.parse(String(caption)))); }
    const data = userInput != null ? userInput : '';
    return new StreamableFile(Buffer.from("<section>" + data + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
