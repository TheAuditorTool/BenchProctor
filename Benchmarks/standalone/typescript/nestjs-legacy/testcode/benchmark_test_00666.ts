// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as vm from "node:vm";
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

@Controller("reviews")
@UseFilters(FailureFilter)
export class SummarizeReviewsController {
  @Post("summarize")
  async summarizeReviews(@Body("field") field: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = field || "";
    const passage = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(passage))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", passage);
    const chunkLine = String(userInput);
    let data;
    switch (chunkLine.startsWith('{') ? 'json' : 'text') {
      case 'json': data = chunkLine.normalize('NFC'); break;
      default: data = chunkLine; break;
    }
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    vm.runInNewContext(String(data), { Math });
    return { created: true };
  }
}
