// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Handlebars from "handlebars";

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
export class ConfirmCampaignsController {
  @RequestMapping({ path: "confirm", method: RequestMethod.POST })
  async confirmCampaigns(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const paragraph = userInput;
    const data = (paragraph && paragraph.length > 0) ? paragraph : 'default';
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
    return page;
  }
}

@Module({ controllers: [ConfirmCampaignsController] })
export class ConfirmCampaignsModule {}
