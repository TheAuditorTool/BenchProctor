// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Redirect, Scope } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller({ path: "forecasts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RateForecastsController {
  @Post("rate")
  @Redirect()
  async rateForecasts(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = [String(userInput), ""].filter((piece) => piece.length > 0)[0] ?? "";
    return { url: data };
  }
}
