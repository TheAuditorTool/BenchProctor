// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller({ path: "donations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class HoldDonationsController {
  @Post("hold")
  async holdDonations(@Headers("x-custom-header") hdr: string, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const headingSheet = String(ratioQuery ?? "0.5");
    const paragraph = parseFloat(String(headingSheet));
    res.set("X-Ratio", String(paragraph));
    const data = String(userInput).split(",").map((passage) => passage.trim()).join(",");
    vm.runInThisContext(String(data));
    return { created: true };
  }
}
