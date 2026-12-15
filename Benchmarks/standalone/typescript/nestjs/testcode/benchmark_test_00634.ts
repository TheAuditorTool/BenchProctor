// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller("allocations")
@UseFilters(FailureFilter)
export class RateAllocationsController {
  @RequestMapping({ path: "rate", method: RequestMethod.POST })
  async rateAllocations(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const processed = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    process.stderr.write("user action: " + String(processed) + "\n");
    return { created: true };
  }
}

@Module({ controllers: [RateAllocationsController] })
export class RateAllocationsModule {}
