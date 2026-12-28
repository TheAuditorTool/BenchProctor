// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller("timesheets")
@UseFilters(FailureFilter)
export class CloseTimesheetsController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  async closeTimesheets(@Headers("authorization") auth: string, @Query("tab") tabQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const paragraph = String(tabQuery ?? "orders");
    const excerptField = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const segment = excerptField.get(String(paragraph));
    if (segment === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Tab", segment);
    const data = `${userInput}`;
    res.set("Refresh", "0; url=" + String(data)).end(); return;
  }
}

@Module({ controllers: [CloseTimesheetsController] })
export class CloseTimesheetsModule {}
