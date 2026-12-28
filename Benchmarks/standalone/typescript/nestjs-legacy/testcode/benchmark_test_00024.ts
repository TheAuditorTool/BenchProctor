// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller("terms")
@UseFilters(FailureFilter)
export class SummarizeTermsController {
  @Post("summarize")
  async summarizeTerms(@Body("item") item: { value?: string }, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const subject = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(subject))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", subject);
    const memoStack: string[] = [];
    memoStack.push(String(userInput));
    const data = memoStack.join("");
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const detailBatch = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
    vm.runInNewContext(String(detailBatch), { Math });
    return { created: true };
  }
}
