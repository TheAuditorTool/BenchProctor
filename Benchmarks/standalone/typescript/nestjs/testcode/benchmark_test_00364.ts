// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, NotFoundException } from "@nestjs/common";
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

@Controller("warranties")
@UseFilters(FailureFilter)
export class ReserveWarrantiesController {
  @RequestMapping({ path: "reserve", method: RequestMethod.POST })
  async reserveWarranties(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = nodeUtil.format("%s", userInput);
    const cipherInfo = crypto.getCipherInfo(String(data));
    if (cipherInfo) {
      const keyLength = cipherInfo.keyLength;
      return { keyLength };
    } else { throw new NotFoundException({ error: "unknown cipher" }); }
    return { created: true };
  }
}

@Module({ controllers: [ReserveWarrantiesController] })
export class ReserveWarrantiesModule {}
