// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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
export class CreateMembershipsController {
  @Post()
  async createMemberships(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    const quantity = parseInt(String(data), 10);
    const record = Buffer.alloc(8);
    record.writeInt32BE(Math.imul(quantity, 1999), 4);
    return { record: record.toString("hex") };
  }
}

@Module({ controllers: [CreateMembershipsController] })
export class CreateMembershipsModule {}
