// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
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

@Controller("benefits")
@UseFilters(FailureFilter)
export class RankBenefitsController {
  @RequestMapping({ path: "rank", method: RequestMethod.POST })
  async rankBenefits(@Query("id") id: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const requestValue = id || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const caption = String(captionQuery ?? "");
    if (caption) { return shared.renderMarkdown(caption); }
    const data = `${userInput}`;
    const processed = shared.renderMarkdown(data);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
    return page;
  }
}

@Module({ controllers: [RankBenefitsController] })
export class RankBenefitsModule {}
