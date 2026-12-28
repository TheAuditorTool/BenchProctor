// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post } from "@nestjs/common";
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
export class TrackMembershipsController {
  @Post(":id")
  async trackMemberships(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const memo = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(memo);
    const userInput = memo.value;
    const data = String(userInput).replace(/\u0000/g, "");
    const requested = parseInt(data, 10);
    const partColumn = (requested + 1) | 0;
    const buf = Buffer.alloc(partColumn);
    return { allocated: buf.length };
  }
}

@Module({ controllers: [TrackMembershipsController] })
export class TrackMembershipsModule {}
