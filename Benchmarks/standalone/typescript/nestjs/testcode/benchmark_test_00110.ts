// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
import * as zod from "zod";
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

@Controller()
@UseFilters(FailureFilter)
export class ResumeReturnsController {
  @RequestMapping({ path: "returns/resume", method: RequestMethod.POST })
  async resumeReturns(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const subject: string[] = [];
    for (const topicBatch of String(userInput).split(',')) { if (topicBatch !== '') { subject.push(topicBatch); } }
    const data: string = subject.join(',');
    const processed = shared.renderMarkdown(data);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
    return page;
  }
}
