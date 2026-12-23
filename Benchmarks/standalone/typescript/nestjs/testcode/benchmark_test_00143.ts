// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Query, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SettleUnitsController {
  @RequestMapping({ path: "units/settle", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async settleUnits(@Body("item") item: { value?: string }, @Query("note") noteQuery: string): Promise<unknown> {
    const requestValue = item?.value || "";
    const userInput = joi.string().validate(requestValue).value;
    const subject = String(noteQuery ?? "");
    if (subject) {
      const stripLeaf = subject.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
      return "<p>" + stripLeaf + "</p>";
    }
    const data = String(userInput).split(/[ \t]+/).join(" ");
    return "<div>" + data + "</div>";
  }
}
