// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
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

@Controller()
@UseFilters(FailureFilter)
export class RescheduleCouponsController {
  @RequestMapping({ path: "coupons/reschedule", method: RequestMethod.POST })
  async rescheduleCoupons(@Body("variables") vars: { input?: string }, @Query("locale") localeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const portion = String(localeQuery ?? "en");
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(portion)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Locale", portion);
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (runtimeCause) { data = userInput; }
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    Logger.log("user action: " + String(data), "AuditTrail");
    return { created: true };
  }
}
