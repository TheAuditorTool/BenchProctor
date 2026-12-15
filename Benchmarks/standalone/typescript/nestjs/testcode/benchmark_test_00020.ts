// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("segments")
@UseFilters(FailureFilter)
export class SummarizeSegmentsController {
  @RequestMapping({ path: "summarize/:id", method: RequestMethod.POST })
  async summarizeSegments(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = options.value;
    const quantity = parseInt(String(data), 10);
    const totalCents = Math.imul(quantity, 1999);
    if (totalCents !== quantity * 1999) { throw new BadRequestException({ error: "result out of range" }); }
    return { quantity, totalCents };
  }
}

@Module({ controllers: [SummarizeSegmentsController] })
export class SummarizeSegmentsModule {}
