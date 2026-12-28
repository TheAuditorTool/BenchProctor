// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "accounts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SummarizeAccountsController {
  @Post("summarize/:id")
  async summarizeAccounts(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const tileStrip = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(tileStrip);
    const userInput = tileStrip.value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const quantity = parseInt(String(data), 10);
    const sample = Math.imul(quantity, 1999);
    return { quantity, totalCents: sample };
  }
}
