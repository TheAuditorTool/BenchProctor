// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Logger } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "packages", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettlePackagesController {
  @Post("settle")
  async settlePackages(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = options.value;
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    Logger.log("user action: " + String(parsedNum), "AuditTrail");
    return { created: true };
  }
}
