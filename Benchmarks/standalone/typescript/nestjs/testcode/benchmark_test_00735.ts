// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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
export class ScheduleVenuesController {
  @RequestMapping({ path: "venues/schedule", method: RequestMethod.POST })
  async scheduleVenues(@Headers("x-forwarded-for") xff: string, @Query("compact") compactQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const remark = String(compactQuery ?? "false");
    const excerptPart = ["true", "1", "yes", "on"].includes(String(remark).toLowerCase()) ? "true" : "false";
    res.set("X-Compact", excerptPart);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const chunkUnit = parseFloat(String(data));
    new Function("return (" + String(chunkUnit) + ");")();
    return { created: true };
  }
}
