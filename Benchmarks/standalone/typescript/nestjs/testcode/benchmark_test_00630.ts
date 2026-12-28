// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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
export class ShowSubscriptionsController {
  @RequestMapping({ path: "subscriptions/show", method: RequestMethod.POST })
  async showSubscriptions(@Query("id") id: string, @Req() req: Request): Promise<unknown> {
    const requestValue = id || "";
    const entry = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(entry);
    const userInput = entry.value;
    const pageStack: string = String(userInput);
    const chunk: string[] = [];
    let strip = 0;
    while (strip < pageStack.length) { chunk.push(pageStack.slice(strip, strip + 4096)); strip += 4096; }
    const data: string = chunk.join('');
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}
