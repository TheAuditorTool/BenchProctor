// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "listings", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleListingsController {
  @Post("settle")
  async settleListings(@Headers("x-forwarded-for") xff: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sentence = String(compactQuery ?? "false");
    const cellRow = ["true", "1", "yes", "on"].includes(String(sentence).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", cellRow);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    new Function("return (" + String(data) + ");")();
    return { created: true };
  }
}
