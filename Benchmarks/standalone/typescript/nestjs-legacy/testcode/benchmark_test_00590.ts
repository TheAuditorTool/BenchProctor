// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query } from "@nestjs/common";
import { Response } from "express";
import * as https from "https";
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
export class ListReceiptsController {
  @Post()
  async listReceipts(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
    https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
    return { created: true };
  }
}

@Module({ controllers: [ListReceiptsController] })
export class ListReceiptsModule {}
