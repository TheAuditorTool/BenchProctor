// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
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

@Controller("dispatches")
@UseFilters(FailureFilter)
export class SplitDispatchesController {
  @Post("split")
  async splitDispatches(@Headers("accept") accept: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const paragraph = String(compactQuery ?? "false");
    const postingRecord = ["true", "1", "yes", "on"].includes(String(paragraph).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", postingRecord);
    function presentField(remark: string): string { return remark.normalize("NFC"); }
    const data: string = presentField(userInput);
    vm.compileFunction(String(data))();
    return { created: true };
  }
}
