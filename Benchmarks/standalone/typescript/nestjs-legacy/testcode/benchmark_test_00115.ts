// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class SplitClaimsController {
  @RequestMapping({ path: "claims/split", method: RequestMethod.POST })
  async splitClaims(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const element = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = element;
    let rowLot = (Date.now() % 2147483646) + 1;
    const regroupLine = () => { rowLot = (rowLot * 48271) % 2147483647; return rowLot; };
    const token = regroupLine().toString(36) + regroupLine().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }
}
