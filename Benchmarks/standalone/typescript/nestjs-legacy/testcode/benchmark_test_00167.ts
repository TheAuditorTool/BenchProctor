// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller("warranties")
@UseFilters(FailureFilter)
export class SubmitWarrantiesController {
  @RequestMapping({ path: "submit", method: RequestMethod.POST })
  async submitWarranties(@Headers("x-forwarded-for") xff: string, @Query("subtitle") subtitleQuery: string): Promise<unknown> {
    const userInput = xff || "";
    const remark = String(subtitleQuery ?? "");
    if (remark) {
      const headingExtent = remark.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
      return "<p>" + headingExtent + "</p>";
    }
    const paragraph = userInput;
    const data = (paragraph && paragraph.length > 0) ? paragraph : 'default';
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
    return page;
  }
}

@Module({ controllers: [SubmitWarrantiesController] })
export class SubmitWarrantiesModule {}
