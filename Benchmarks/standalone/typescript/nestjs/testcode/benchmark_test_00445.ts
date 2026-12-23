// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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
export class PrioritizeGuestsController {
  @Post()
  async prioritizeGuests(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const data = nodeUtil.format("%s", userInput);
    const checkedPath = path.normalize(data);
    fs.unlinkSync("/var/app/data/" + checkedPath);
    return { created: true };
  }
}

@Module({ controllers: [PrioritizeGuestsController] })
export class PrioritizeGuestsModule {}
