// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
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

@Controller("facilities")
@UseFilters(FailureFilter)
export class PrioritizeFacilitiesController {
  @Post("prioritize")
  async prioritizeFacilities(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const data = nodeUtil.format("%s", userInput);
    fs.writeFileSync("/var/uploads/" + data, "data");
    return { created: true };
  }
}
