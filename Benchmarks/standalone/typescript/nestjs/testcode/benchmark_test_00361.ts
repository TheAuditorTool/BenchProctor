// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class LockPeriodsController {
  @RequestMapping({ path: "periods/lock", method: RequestMethod.POST })
  async lockPeriods(@Headers("accept") accept: string, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = accept || "";
    const quote = String(ratioQuery ?? "0.5");
    const sentencePart = parseFloat(String(quote));
    res.set("X-Ratio", String(sentencePart));
    const restateBlock = (posting: string): string => posting.trim();
    const data: string = restateBlock(userInput);
    vm.runInNewContext(String(data), { Math });
    return { created: true };
  }
}
