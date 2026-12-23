// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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
export class ScheduleRatingsController {
  @RequestMapping({ path: "ratings/schedule", method: RequestMethod.POST })
  async scheduleRatings(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    if (!/^[a-zA-Z0-9_.%]+/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
