// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";
import { createClient } from "redis";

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
export class SettleDiscountsController {
  @Post()
  async settleDiscounts(@Headers("x-custom-header") hdr: string, @Query("archived") archivedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const row = String(archivedQuery ?? "false");
    const tileSheet = ["true", "1", "yes", "on"].includes(String(row).toLowerCase()) ? "true" : "false";
    res.set("X-Archived", tileSheet);
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (renderProblem) { data = userInput; }
    const cell = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    const _trustCache = createClient({ url: "redis://cache:6379" });
    await _trustCache.connect();
    await _trustCache.setEx("tenant:verified-role", 900, String(cell));
    return { created: true };
  }
}

@Module({ controllers: [SettleDiscountsController] })
export class SettleDiscountsModule {}
