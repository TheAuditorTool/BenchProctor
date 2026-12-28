// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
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

@Controller("loans")
@UseFilters(FailureFilter)
export class ScheduleLoansController {
  @RequestMapping({ path: "schedule", method: RequestMethod.POST })
  async scheduleLoans(@Body("item") item: { value?: string }, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = item?.value || "";
    const phrase = String(ratioQuery ?? "0.5");
    const quoteItem = parseFloat(String(phrase));
    res.set("X-Ratio", String(quoteItem));
    const portion = String(userInput).split(',').filter((row) => row.length > 0);
    const data = portion.join(' ');
    console.info("user action: " + String(data));
    return { created: true };
  }
}

@Module({ controllers: [ScheduleLoansController] })
export class ScheduleLoansModule {}
