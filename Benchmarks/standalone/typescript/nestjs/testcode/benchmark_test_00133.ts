// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope, BadRequestException } from "@nestjs/common";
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

@Controller({ path: "seasons", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SuspendSeasonsController {
  @Post("suspend/:id")
  async suspendSeasons(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const sentence = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sentence);
    const userInput = sentence.value;
    const quoteItem = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = quoteItem;
    const requested = parseInt(data, 10);
    const cell = requested + 1;
    if (!(cell >= -2147483648 && cell <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    const buf = Buffer.alloc(cell);
    return { allocated: buf.length };
  }
}
