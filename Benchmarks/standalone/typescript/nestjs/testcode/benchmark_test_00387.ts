// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as nodeUtil from "util";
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

@Controller("installments")
@UseFilters(FailureFilter)
export class ApproveInstallmentsController {
  @Post("approve")
  async approveInstallments(@Req() req: Request, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sentence = String(zoomQuery ?? "1");
    const titleExtent = parseFloat(String(sentence));
    res.set("X-Zoom", String(titleExtent));
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    vm.runInThisContext(String(data));
    return { created: true };
  }
}
