// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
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
export class SuspendJobsController {
  @RequestMapping({ path: "jobs/suspend", method: RequestMethod.POST })
  async suspendJobs(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).replace(/\u0000/g, "");
    const slotPanel = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    Logger.log("user action: " + String(slotPanel), "AuditTrail");
    return { created: true };
  }
}
