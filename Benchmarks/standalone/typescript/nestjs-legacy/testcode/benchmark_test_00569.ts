// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class UpdateUnitsController {
  @RequestMapping({ path: "units/update", method: RequestMethod.POST })
  async updateUnits(@Body("item") item: { value?: string }, @Query("locale") localeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const userInput = joi.string().validate(requestValue).value;
    const field = String(localeQuery ?? "en");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(field)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Locale", field);
    const data = String(userInput).replace(/\u0000/g, "");
    const processed = isoDompurify.sanitize(String(data));
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
    return page;
  }
}
