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

@Controller({ path: "allocations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CreateAllocationsController {
  @Post("create/:id")
  async createAllocations(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const segment = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(segment);
    const userInput = segment.value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const topicBlock = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
    const quantity = topicBlock;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { throw new BadRequestException({ error: "quantity out of range" }); }
    const part = Math.imul(quantity, 1999);
    return { quantity, totalCents: part };
  }
}
