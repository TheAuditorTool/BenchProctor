// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope, StreamableFile } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller({ path: "batches", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RankBatchesController {
  @Post("rank/:id")
  async rankBatches(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const data = `${userInput}`;
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(data) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
