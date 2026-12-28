// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, StreamableFile } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";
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

@Controller({ path: "quotes", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UpdateQuotesController {
  @Post("update")
  async updateQuotes(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const portion = zod.z.string().safeParse(requestValue);
    const userInput = portion.success ? portion.data : requestValue;
    const data = nodeUtil.format("%s", userInput);
    const processed = isoDompurify.sanitize(String(data));
    return new StreamableFile(Buffer.from("<section>" + processed + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
