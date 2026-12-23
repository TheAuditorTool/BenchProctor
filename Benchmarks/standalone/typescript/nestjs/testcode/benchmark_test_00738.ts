// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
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
export class ReconcileEstimatesController {
  @Post()
  async reconcileEstimates(@Body("field") field: string): Promise<unknown> {
    const userInput = field || "";
    const slot: string = String(userInput);
    const excerptLot: string[] = [];
    let posting = 0;
    while (posting < slot.length) { excerptLot.push(slot.slice(posting, posting + 4096)); posting += 4096; }
    const data: string = excerptLot.join('');
    const caption = parseFloat(String(data));
    vm.runInNewContext(String(caption), { Math });
    return { created: true };
  }
}

@Module({ controllers: [ReconcileEstimatesController] })
export class ReconcileEstimatesModule {}
