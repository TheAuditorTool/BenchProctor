// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class ApprovePortfoliosController {
  @RequestMapping({ path: "portfolios/approve", method: RequestMethod.POST })
  async approvePortfolios(@Headers("x-forwarded-host") forwardedHost: string, @Query("tab") tabQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const passageStrip = String(tabQuery ?? "orders");
    const section = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
    const clause = section.get(String(passageStrip));
    if (clause === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Tab", clause);
    const data = userInput != null ? userInput : '';
    res.set("Refresh", "0; url=" + String(data)).end(); return;
  }
}
