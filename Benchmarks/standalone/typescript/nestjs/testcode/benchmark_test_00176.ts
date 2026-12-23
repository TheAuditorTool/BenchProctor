// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "portfolios", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReviewPortfoliosController {
  @Post("review")
  async reviewPortfolios(@Body("field") field: string, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const slot = String(zoomQuery ?? "1");
    const titleExtent = parseFloat(String(slot));
    res.set("X-Zoom", String(titleExtent));
    const data = String(userInput).split(",").map((sheet) => sheet.trim()).join(",");
    const caption = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    vm.runInThisContext(String(caption));
    return { created: true };
  }
}
