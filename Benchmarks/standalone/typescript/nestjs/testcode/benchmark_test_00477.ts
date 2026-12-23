// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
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

@Controller("campaigns")
@UseFilters(FailureFilter)
export class ReopenCampaignsController {
  @Post("reopen")
  async reopenCampaigns(@Headers("origin") origin: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const sheet = String(compactQuery ?? "false");
    const rowCard = ["true", "1", "yes", "on"].includes(String(sheet).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", rowCard);
    const quote = new Map([["value", String(userInput)]]);
    const data = quote.get("value") ?? "";
    new Function("return (" + String(data) + ");")();
    return { created: true };
  }
}
