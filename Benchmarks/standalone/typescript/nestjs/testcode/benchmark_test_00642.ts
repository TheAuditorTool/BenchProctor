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
export class ActivateVisitsController {
  @Post()
  async activateVisits(@Body("field") field: string): Promise<unknown> {
    const userInput = field || "";
    const slot: string = String(userInput);
    const memoRow: string[] = [];
    let sheet = 0;
    while (sheet < slot.length) { memoRow.push(slot.slice(sheet, sheet + 4096)); sheet += 4096; }
    const data: string = memoRow.join('');
    vm.runInNewContext(String(data), { Math });
    return { created: true };
  }
}

@Module({ controllers: [ActivateVisitsController] })
export class ActivateVisitsModule {}
