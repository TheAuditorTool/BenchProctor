// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller("venues")
@UseFilters(FailureFilter)
export class RescheduleVenuesController {
  @RequestMapping({ path: "reschedule", method: RequestMethod.POST })
  async rescheduleVenues(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const userInput = joi.string().validate(requestValue).value;
    const content = userInput;
    const data = (content && content.length > 0) ? content : 'default';
    const keyLength = crypto.getCipherInfo(String(data))!.keyLength;
    return { keyLength };
  }
}

@Module({ controllers: [RescheduleVenuesController] })
export class RescheduleVenuesModule {}
