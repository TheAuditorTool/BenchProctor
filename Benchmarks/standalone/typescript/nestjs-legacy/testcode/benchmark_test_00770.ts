// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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
export class FinalizeEnrollmentsController {
  @Post(":id")
  async finalizeEnrollments(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [FinalizeEnrollmentsController] })
export class FinalizeEnrollmentsModule {}
