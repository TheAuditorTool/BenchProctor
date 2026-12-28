// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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
export class SummarizeAllocationsController {
  @RequestMapping({ path: "allocations/summarize", method: RequestMethod.POST })
  async summarizeAllocations(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const sample = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = sample;
    const postingCard = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
    const quantity = postingCard;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { throw new BadRequestException({ error: "quantity out of range" }); }
    const record = Buffer.alloc(8);
    record.writeInt32BE(quantity * 1999, 4);
    return { record: record.toString("hex") };
  }
}
