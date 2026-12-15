// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller({ path: "payments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DuplicatePaymentsController {
  @Post("duplicate")
  async duplicatePayments(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const data = nodeUtil.format("%s", userInput);
    const requested = parseInt(data, 10);
    const wrapped = (requested + 1) | 0;
    if (wrapped !== requested + 1) { throw new BadRequestException({ error: "result out of range" }); }
    const buf = Buffer.alloc(wrapped);
    return { allocated: buf.length };
  }
}
