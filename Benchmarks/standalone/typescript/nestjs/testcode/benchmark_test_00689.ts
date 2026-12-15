// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Req, Scope } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "periods", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CreatePeriodsController {
  @Post("create")
  async createPeriods(@Headers("x-forwarded-host") forwardedHost: string, @Req() req: Request): Promise<unknown> {
    const userInput = forwardedHost || "";
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    req.app.set("announcement", String(parsedNum));
    return { created: true };
  }
}
