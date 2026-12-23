// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class HoldVisitsController {
  @Post()
  async holdVisits(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const element = String(userInput);
    let data;
    switch (element.startsWith('{') ? 'json' : 'text') {
      case 'json': data = element.normalize('NFC'); break;
      default: data = element; break;
    }
    const noteSlip = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const token = Array.from({ length: 16 }, () => noteSlip[crypto.randomInt(noteSlip.length)]).join("") + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [HoldVisitsController] })
export class HoldVisitsModule {}
