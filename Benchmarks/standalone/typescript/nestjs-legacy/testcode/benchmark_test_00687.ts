// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post } from "@nestjs/common";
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

@Controller("forecasts")
@UseFilters(FailureFilter)
export class UpdateForecastsController {
  @Post("update/:id")
  async updateForecasts(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const entry: string[] = [];
    for (const noticeExtent of String(userInput).split(',')) { if (noticeExtent !== '') { entry.push(noticeExtent); } }
    const data: string = entry.join(',');
    const processed = data.replace("<", "&lt;").replace(">", "&gt;");
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
    return page;
  }
}
