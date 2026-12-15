// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "workorders", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ListWorkordersController {
  @Post("list")
  async listWorkorders(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    const recordCount = parseInt(String(data), 10);
    const tableBytes = (recordCount * 64) >>> 0;
    if (tableBytes !== recordCount * 64) { throw new BadRequestException({ error: "result out of range" }); }
    const table = new ArrayBuffer(tableBytes);
    return { allocated: table.byteLength };
  }
}
