// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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
export class HoldPaymentsController {
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async holdPayments(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const _coerced = parseFloat(String(data));
    const parsedNum = _coerced;
    vm.runInNewContext(String(parsedNum), { Math });
    return { created: true };
  }
}

@Module({ controllers: [HoldPaymentsController] })
export class HoldPaymentsModule {}
