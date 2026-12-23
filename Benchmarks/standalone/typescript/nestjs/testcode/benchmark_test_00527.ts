// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Module, Query, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("deposits")
@UseFilters(FailureFilter)
export class PlanDepositsController {
  @RequestMapping({ path: "plan", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async planDeposits(@Body("item") item: { value?: string }, @Query("note") noteQuery: string): Promise<unknown> {
    const requestValue = item?.value || "";
    const userInput = joi.string().validate(requestValue).value;
    const subject = String(noteQuery ?? "");
    if (subject) {
      const titleItem = subject.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
      return "<p>" + titleItem + "</p>";
    }
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + processed + "</div>";
  }
}

@Module({ controllers: [PlanDepositsController] })
export class PlanDepositsModule {}
