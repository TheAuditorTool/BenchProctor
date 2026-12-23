// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller("benefits")
@UseFilters(FailureFilter)
export class ReassignBenefitsController {
  @Post("reassign")
  @Header("Content-Type", "text/html")
  async reassignBenefits(@Headers("accept") accept: string, @Query("headline") headlineQuery: string): Promise<unknown> {
    const userInput = accept || "";
    const card = String(headlineQuery ?? "");
    if (card) {
      return nunjucks.renderString('<p class="note">{{ note }}</p>', { note: card });
    }
    const data = nodeUtil.format("%s", userInput);
    return "<div>" + data + "</div>";
  }
}
