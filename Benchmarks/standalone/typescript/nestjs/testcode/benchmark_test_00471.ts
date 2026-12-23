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

@Controller({ path: "returns", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PlanReturnsController {
  @Post("plan")
  async planReturns(@Headers("accept") accept: string, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const field = String(ratioQuery ?? "0.5");
    const excerptTile = parseFloat(String(field));
    res.set("X-Ratio", String(excerptTile));
    const convertEntry = (sheet: string): string => sheet.trim();
    const data: string = convertEntry(userInput);
    const posting = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    vm.runInNewContext(String(posting), { Math });
    return { created: true };
  }
}
