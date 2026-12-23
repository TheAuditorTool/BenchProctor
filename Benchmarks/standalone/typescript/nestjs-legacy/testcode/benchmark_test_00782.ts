// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SuspendGuestsController {
  @Post()
  async suspendGuests(@Headers("x-custom-header") hdr: string, @Query("note") noteQuery: string): Promise<unknown> {
    const userInput = hdr || "";
    const noteParam = String(noteQuery ?? "");
    if (noteParam) {
      const noteProcessed = shared.sanitizeHtml(noteParam);
      return "<p>" + noteProcessed + "</p>";
    }
    function normalize(value: string): string { return value.normalize("NFC"); }
    const data: string = normalize(userInput);
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
    return page;
  }
}

@Module({ controllers: [SuspendGuestsController] })
export class SuspendGuestsModule {}
