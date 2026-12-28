// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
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
export class ActivateOrdersController {
  @RequestMapping({ path: "orders/activate", method: RequestMethod.POST })
  async activateOrders(@Headers("x-forwarded-for") xff: string, @Query("subtitle") subtitleQuery: string): Promise<unknown> {
    const userInput = xff || "";
    const row = String(subtitleQuery ?? "");
    if (row) {
      const passagePage = row.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
      return "<p>" + passagePage + "</p>";
    }
    const memo = userInput;
    const data = (memo && memo.length > 0) ? memo : 'default';
    const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
    return page;
  }
}
