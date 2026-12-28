// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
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

@Controller("payouts")
@UseFilters(FailureFilter)
export class PublishPayoutsController {
  @RequestMapping({ path: "publish", method: RequestMethod.POST })
  async publishPayouts(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const passageRecord = String(userInput);
    let data;
    switch (passageRecord.startsWith('{') ? 'json' : 'text') {
      case 'json': data = passageRecord.normalize('NFC'); break;
      default: data = passageRecord; break;
    }
    const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
    return { token };
  }
}

@Module({ controllers: [PublishPayoutsController] })
export class PublishPayoutsModule {}
