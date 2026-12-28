// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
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
export class FinalizeForecastsController {
  @Post("finalize")
  async finalizeForecasts(@Headers("accept") accept: string, @Req() req: Request): Promise<unknown> {
    const userInput = accept || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const memoStack = parseFloat(String(data));
    req.app.locals.announcement = String(memoStack);
    return { created: true };
  }
}
