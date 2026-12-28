// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "jobs", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ConfirmJobsController {
  @Post("confirm")
  async confirmJobs(@Body("item") item: { value?: string }, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = item?.value || "";
    const sample = String(ratioQuery ?? "0.5");
    const panelField = parseFloat(String(sample));
    res.set("X-Ratio", String(panelField));
    const phrase = String(userInput).split(',').filter((itemPanel) => itemPanel.length > 0);
    const data = phrase.join(' ');
    const rowCard = parseFloat(String(data));
    console.info("user action: " + String(rowCard));
    return { created: true };
  }
}
