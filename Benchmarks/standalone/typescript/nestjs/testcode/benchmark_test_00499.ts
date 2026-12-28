// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller({ path: "fulfillments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class BatchFulfillmentsController {
  @Post("batch")
  async batchFulfillments(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    function adaptLot(memo: string): string { return memo.normalize("NFC"); }
    const data: string = adaptLot(userInput);
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    fs.appendFileSync("report.csv", data + ",ok\n");
    return { status: "ok" };
  }
}
