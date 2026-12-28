// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "budgets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RateBudgetsController {
  @Post("rate")
  async rateBudgets(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    const textItem = new URLSearchParams(String(data)).get("token");
    if (textItem !== null) {
      const token = textItem.trim();
      return { token };
    } else { throw new BadRequestException({ error: "token missing" }); }
  }
}
