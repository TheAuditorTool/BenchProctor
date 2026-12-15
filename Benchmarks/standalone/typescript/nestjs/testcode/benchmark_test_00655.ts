// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
import * as dgram from "dgram";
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

@Controller("coupons")
@UseFilters(FailureFilter)
export class SummarizeCouponsController {
  @Post("summarize")
  async summarizeCoupons(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(userInput)).hostname, () => probe.close());
    return { created: true };
  }
}
