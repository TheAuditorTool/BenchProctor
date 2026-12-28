// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, BadRequestException } from "@nestjs/common";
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
export class RestorePeriodsController {
  @Post()
  async restorePeriods(@Query("id") id: string, @Query("account") accountQuery: string): Promise<unknown> {
    const requestValue = id || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const titleStrip = String(accountQuery ?? "none");
    const postingPiece = String(titleStrip).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
    console.info("account " + postingPiece);
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(userInput)) { throw new BadRequestException({error:"invalid"}); }
    console.info("user action: " + String(userInput));
    return { created: true };
  }
}

@Module({ controllers: [RestorePeriodsController] })
export class RestorePeriodsModule {}
