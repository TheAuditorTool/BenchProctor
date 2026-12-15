// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller("dispatches")
@UseFilters(FailureFilter)
export class ResumeDispatchesController {
  @RequestMapping({ path: "resume", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async resumeDispatches(@Headers("authorization") basicAuth: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const caption = String(captionQuery ?? "");
    if (caption) { return isoDompurify.sanitize(String(caption)); }
    const _clean = isoDompurify.sanitize(String(userInput));
    const processed = _clean;
    return "<div>" + processed + "</div>";
  }
}

@Module({ controllers: [ResumeDispatchesController] })
export class ResumeDispatchesModule {}
