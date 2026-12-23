// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller({ path: "visits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ApproveVisitsController {
  @Post("approve")
  @Header("Content-Type", "text/html")
  async approveVisits(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const subject = String(userInput).split(',').filter((columnBatch) => columnBatch.length > 0);
    const data = subject.join(' ');
    return shared.escapeHtml(data);
  }
}
