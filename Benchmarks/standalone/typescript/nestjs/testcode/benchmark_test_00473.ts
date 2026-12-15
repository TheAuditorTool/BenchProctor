// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "kits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReassignKitsController {
  @Post("reassign")
  async reassignKits(@Headers("x-forwarded-host") forwardedHost: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const caption = String(captionQuery ?? "");
    if (caption) { return isoDompurify.sanitize(String(caption)); }
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(userInput).split("\n").forEach(collect);
    const data: string = lines.join("\n");
    const _clean = isoDompurify.sanitize(String(data));
    const processed = _clean;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
    return page;
  }
}
