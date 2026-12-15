// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Logger } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("budgets")
@UseFilters(FailureFilter)
export class ConfirmBudgetsController {
  @RequestMapping({ path: "confirm", method: RequestMethod.POST })
  async confirmBudgets(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    Logger.log("user action: " + String(data), "AuditTrail");
    return { created: true };
  }
}

@Module({ controllers: [ConfirmBudgetsController] })
export class ConfirmBudgetsModule {}
