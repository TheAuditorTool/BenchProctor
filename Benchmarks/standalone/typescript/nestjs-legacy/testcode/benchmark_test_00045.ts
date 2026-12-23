// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "invoices", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReserveInvoicesController {
  @Post("reserve")
  async reserveInvoices(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = `${userInput}`;
    const token = crypto.randomUUID() + "-" + String(data).slice(0, 8);
    return { token };
  }
}
