// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ReopenQuotesController {
  @Post()
  async reopenQuotes(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const listing = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = listing.value;
    const clauseSlip = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    await fetch(String(clauseSlip), { redirect: "manual" });
    return { created: true };
  }
}

@Module({ controllers: [ReopenQuotesController] })
export class ReopenQuotesModule {}
