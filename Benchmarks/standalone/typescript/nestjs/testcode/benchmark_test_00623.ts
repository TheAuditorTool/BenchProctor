// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Header, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("campaigns")
@UseFilters(FailureFilter)
export class FinalizeCampaignsController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async finalizeCampaigns(@Cookies("session_token") cookieToken: string, @Query("caption") captionQuery: string): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const caption = String(captionQuery ?? "");
    if (caption) { return isoDompurify.sanitize(String(marked.parse(String(caption)))); }
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
    return page;
  }
}

@Module({ controllers: [FinalizeCampaignsController] })
export class FinalizeCampaignsModule {}
