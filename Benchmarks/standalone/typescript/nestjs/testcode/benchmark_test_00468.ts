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

@Controller("vehicles")
@UseFilters(FailureFilter)
export class SummarizeVehiclesController {
  @RequestMapping({ path: "summarize", method: RequestMethod.POST })
  async summarizeVehicles(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const data = nodeUtil.format("%s", userInput);
    const requested = parseInt(data, 10);
    const passage = (requested + 1) | 0;
    const buf = Buffer.alloc(passage);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [SummarizeVehiclesController] })
export class SummarizeVehiclesModule {}
