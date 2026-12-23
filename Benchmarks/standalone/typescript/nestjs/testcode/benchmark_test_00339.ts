// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller("itineraries")
@UseFilters(FailureFilter)
export class ReconcileItinerariesController {
  @Post("reconcile")
  @UseInterceptors(FileInterceptor("file"))
  async reconcileItineraries(@UploadedFile() file: Express.Multer.File, @Query("headline") headlineQuery: string): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const subject = String(headlineQuery ?? "");
    if (subject) {
      const snapshotRow = isoDompurify.sanitize(String(marked.parse(String(subject))));
      return "<p>" + snapshotRow + "</p>";
    }
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
    return page;
  }
}
