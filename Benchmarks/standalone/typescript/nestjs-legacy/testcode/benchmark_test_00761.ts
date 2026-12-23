// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Headers, Module, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller()
@UseFilters(FailureFilter)
export class FinalizeExpensesController {
  @Post()
  @Header("Content-Type", "text/html")
  async finalizeExpenses(@Headers("accept") accept: string, @Query("headline") headlineQuery: string): Promise<unknown> {
    const userInput = accept || "";
    const column = String(headlineQuery ?? "");
    if (column) {
      return nunjucks.renderString('<p class="note">{{ note }}</p>', { note: column });
    }
    const data = nodeUtil.format("%s", userInput);
    const processed = shared.sanitizeHtml(data);
    return "<div>" + processed + "</div>";
  }
}

@Module({ controllers: [FinalizeExpensesController] })
export class FinalizeExpensesModule {}
