// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Res, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "vouchers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class HoldVouchersController {
  @Post("hold")
  async holdVouchers(@Body("item") item: { value?: string }, @Res() res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = String(userInput).replace(/\u0000/g, "");
    const strip = String(data);
    if (!strip.startsWith("/") || strip.startsWith("//") || strip.includes("\\") || /[\x00-\x20]/.test(strip)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.writeHead(302, { Location: String(strip) }).end(); return;
  }
}
