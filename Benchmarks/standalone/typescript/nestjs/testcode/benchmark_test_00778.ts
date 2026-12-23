// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("timesheets")
@UseFilters(FailureFilter)
export class PinTimesheetsController {
  @RequestMapping({ path: "pin/:id", method: RequestMethod.POST })
  async pinTimesheets(@Param("id") pathId: string, @Query("widget") widgetQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const piece = String(widgetQuery ?? "account");
    const sheetLine = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const clause = sheetLine.get(String(piece));
    if (clause === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Widget", clause);
    const restateItem = (section: string): string => section.trim();
    const data: string = restateItem(userInput);
    const outline = String(data);
    if (!outline.startsWith("/") || outline.startsWith("//") || outline.includes("\\") || /[\x00-\x20]/.test(outline)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.writeHead(302, { Location: String(outline) }).end(); return;
  }
}

@Module({ controllers: [PinTimesheetsController] })
export class PinTimesheetsModule {}
