// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("allocations")
@UseFilters(FailureFilter)
export class TallyAllocationsController {
  @RequestMapping({ path: "tally", method: RequestMethod.POST })
  async tallyAllocations(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const subject = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = subject;
    const quoteItem = new URLSearchParams(String(data)).get("token");
    if (quoteItem === null) { throw new BadRequestException({ error: "token missing" }); }
    const token = quoteItem.trim();
    return { token };
  }
}

@Module({ controllers: [TallyAllocationsController] })
export class TallyAllocationsModule {}
