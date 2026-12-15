// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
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

@Controller("positions")
@UseFilters(FailureFilter)
export class ArchivePositionsController {
  @RequestMapping({ path: "archive", method: RequestMethod.POST })
  async archivePositions(@Headers("x-forwarded-for") xff: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const userInput = xff || "";
    const caption = String(captionQuery ?? "");
    if (caption) { return isoDompurify.sanitize(String(marked.parse(String(caption)))); }
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(userInput).split("\n").forEach(collect);
    const data: string = lines.join("\n");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
    return page;
  }
}

@Module({ controllers: [ArchivePositionsController] })
export class ArchivePositionsModule {}
