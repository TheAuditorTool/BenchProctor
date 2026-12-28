// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Query, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SplitDiscountsController {
  @RequestMapping({ path: "discounts/split/:id", method: RequestMethod.POST })
  async splitDiscounts(@Param("id") pathId: string, @Query("headline") headlineQuery: string): Promise<unknown> {
    const userInput = pathId;
    const portion = String(headlineQuery ?? "");
    if (portion) {
      return nunjucks.renderString('<p class="note">{{ note }}</p>', { note: portion });
    }
    const tokens = String(userInput).split(',').filter((t) => t.length > 0);
    const data = tokens.join(' ');
    return new StreamableFile(Buffer.from("<section>" + String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
