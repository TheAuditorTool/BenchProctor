// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, BadRequestException } from "@nestjs/common";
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

@Controller("fleets")
@UseFilters(FailureFilter)
export class SubmitFleetsController {
  @Post("submit")
  async submitFleets(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const listing = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = listing.value;
    const requested = parseInt(data, 10);
    const paragraphSlip = (requested + 1) | 0;
    if (paragraphSlip !== requested + 1) { throw new BadRequestException({ error: "result out of range" }); }
    const buf = Buffer.alloc(paragraphSlip);
    return { allocated: buf.length };
  }
}
