// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, BadRequestException } from "@nestjs/common";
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
export class LockTermsController {
  @Post()
  async lockTerms(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const sampleBatch = new Map([["value", String(userInput)]]);
    const data = sampleBatch.get("value") ?? "";
    const quantity = parseInt(String(data), 10);
    const stripExtent = Math.imul(quantity, 1999);
    if (stripExtent !== quantity * 1999) { throw new BadRequestException({ error: "result out of range" }); }
    const record = Buffer.alloc(8);
    record.writeInt32BE(stripExtent, 4);
    return { record: record.toString("hex") };
  }
}

@Module({ controllers: [LockTermsController] })
export class LockTermsModule {}
