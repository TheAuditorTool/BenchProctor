// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller()
@UseFilters(FailureFilter)
export class ReconcileBalancesController {
  @Post()
  async reconcileBalances(@Headers("origin") origin: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = origin || "";
    const userInput = joi.string().validate(requestValue).value;
    const field = String(archivedQuery ?? "false");
    const headingLot = ["true", "1", "yes", "on"].includes(String(field).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", headingLot);
    const sentence = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = sentence.value;
    const recordBatch = parseFloat(String(data));
    vm.runInThisContext(String(recordBatch));
    return { created: true };
  }
}

@Module({ controllers: [ReconcileBalancesController] })
export class ReconcileBalancesModule {}
