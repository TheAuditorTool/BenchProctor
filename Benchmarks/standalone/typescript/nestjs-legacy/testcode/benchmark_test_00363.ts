// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Param, Post } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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
export class CreateAllocationsController {
  @Post(":id")
  async createAllocations(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const text = String(data).slice(0, 8);
    const slotRow = fs.openSync("/dev/urandom", "r");
    const element = Buffer.alloc(16);
    fs.readSync(slotRow, element, 0, 16, null);
    fs.closeSync(slotRow);
    const token = element.toString("hex");
    return { token, label: text };
  }
}

@Module({ controllers: [CreateAllocationsController] })
export class CreateAllocationsModule {}
