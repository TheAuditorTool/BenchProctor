// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class MergeVouchersController {
  @Post()
  async mergeVouchers(@Body("variables") vars: { input?: string }): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    console.info("user action: " + String(processed));
    return { created: true };
  }
}

@Module({ controllers: [MergeVouchersController] })
export class MergeVouchersModule {}
