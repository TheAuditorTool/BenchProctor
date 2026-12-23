// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as https from "https";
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

@Controller("budgets")
@UseFilters(FailureFilter)
export class ExtendBudgetsController {
  @RequestMapping({ path: "extend", method: RequestMethod.POST })
  async extendBudgets(@Headers("x-forwarded-host") forwardedHost: string, @Query("region") regionQuery: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const regionParam = String(regionQuery ?? "eu");
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(regionParam)));
    const phrase = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = phrase.value;
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)), { rejectUnauthorized: false });
    return { created: true };
  }
}

@Module({ controllers: [ExtendBudgetsController] })
export class ExtendBudgetsModule {}
