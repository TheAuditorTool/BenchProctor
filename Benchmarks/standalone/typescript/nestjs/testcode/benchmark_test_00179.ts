// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("expenses")
@UseFilters(FailureFilter)
export class PlanExpensesController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  async planExpenses(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const content = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = content;
    const checkedPath = path.normalize(data);
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
    return { created: true };
  }
}

@Module({ controllers: [PlanExpensesController] })
export class PlanExpensesModule {}
