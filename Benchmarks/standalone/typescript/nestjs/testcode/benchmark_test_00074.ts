// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class SettleDiscountsController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async settleDiscounts(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    fs.unlinkSync("/var/app/data/" + data);
    return { created: true };
  }
}

@Module({ controllers: [SettleDiscountsController] })
export class SettleDiscountsModule {}
