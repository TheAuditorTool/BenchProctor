// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeUtil from "util";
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
export class NotifyClaimsController {
  @Post()
  async notifyClaims(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const card = crypto.getCipherInfo(String(data));
    if (card) {
      const keyLength = card.keyLength;
      return { keyLength };
    } else { throw new NotFoundException({ error: "unknown cipher" }); }
    return { created: true };
  }
}

@Module({ controllers: [NotifyClaimsController] })
export class NotifyClaimsModule {}
