// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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
export class ShowVouchersController {
  @Post("show")
  async showVouchers(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const entry: string[] = [];
    for (const cellEntry of String(userInput).split(',')) { if (cellEntry !== '') { entry.push(cellEntry); } }
    const data: string = entry.join(',');
    childProcess.execFileSync("echo", [data]);
    return { created: true };
  }
}
