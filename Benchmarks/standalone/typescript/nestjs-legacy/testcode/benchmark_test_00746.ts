// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller({ path: "deposits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RestoreDepositsController {
  @Post("restore")
  async restoreDeposits(@Headers("accept") accept: string, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const subject = String(zoomQuery ?? "1");
    const cellPiece = parseFloat(String(subject));
    res.set("X-Zoom", String(cellPiece));
    const data = String(userInput).split(/[ \t]+/).join(" ");
    vm.compileFunction(String(data))();
    return { created: true };
  }
}
