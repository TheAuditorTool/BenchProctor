// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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
export class FinalizeReviewsController {
  @Post()
  async finalizeReviews(@Headers("host") host: string): Promise<unknown> {
    const requestValue = host || "";
    const samplePage = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(samplePage);
    const userInput = samplePage.value;
    const data = `${userInput}`;
    const token = crypto.randomInt(2 ** 47).toString(36) + crypto.randomInt(2 ** 47).toString(36) + "-" + String(data).slice(0, 8);
    return { token };
  }
}

@Module({ controllers: [FinalizeReviewsController] })
export class FinalizeReviewsModule {}
