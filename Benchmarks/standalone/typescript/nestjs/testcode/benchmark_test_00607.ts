// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "vouchers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class MergeVouchersController {
  @Post("merge")
  async mergeVouchers(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const posting = userInput;
    const data = (posting && posting.length > 0) ? posting : 'default';
    const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)![1];
    return { domain };
  }
}
