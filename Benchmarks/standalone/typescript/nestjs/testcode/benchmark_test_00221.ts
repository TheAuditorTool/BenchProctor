// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as https from "https";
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

@Controller()
@UseFilters(FailureFilter)
export class SchedulePlansController {
  @RequestMapping({ path: "plans/schedule", method: RequestMethod.POST })
  async schedulePlans(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const sentence = zod.z.string().safeParse(requestValue);
    const userInput = sentence.success ? sentence.data : requestValue;
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(userInput)));
    return { created: true };
  }
}
