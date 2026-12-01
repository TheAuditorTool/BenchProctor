// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Req } from "@nestjs/common";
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

@Controller("benchmark")
@UseFilters(FailureFilter)
export class BenchmarkController {
  @Post("BenchmarkTest00209")
  async BenchmarkTest00209(@Headers("authorization") auth: string, @Req() req: Request): Promise<unknown> {
    const userInput = auth || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    Object.assign(req.session, { data: String(parsedNum), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
