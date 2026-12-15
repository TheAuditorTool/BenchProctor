// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller()
@UseFilters(FailureFilter)
export class ReconcileLoansController {
  @RequestMapping({ path: "loans/reconcile", method: RequestMethod.POST })
  async reconcileLoans(@Headers("user-agent") ua: string): Promise<unknown> {
    const userInput = ua || "";
    const received = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = received;
    const token = crypto.randomBytes(12).toString("base64url") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
