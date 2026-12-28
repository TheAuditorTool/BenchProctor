// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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
export class CancelPrescriptionsController {
  @RequestMapping({ path: "prescriptions/cancel", method: RequestMethod.POST })
  async cancelPrescriptions(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const record = String(userInput);
    let data;
    switch (record.startsWith('{') ? 'json' : 'text') {
      case 'json': data = record.normalize('NFC'); break;
      default: data = record; break;
    }
    console.info("user action: " + String(data));
    return { created: true };
  }
}
