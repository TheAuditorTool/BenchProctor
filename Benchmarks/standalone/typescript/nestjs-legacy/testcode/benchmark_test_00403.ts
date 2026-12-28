// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "carriers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class FinalizeCarriersController {
  @Post("finalize")
  async finalizeCarriers(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const userInput = joi.string().validate(requestValue).value;
    const chunk: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { chunk.push(token); } }
    const data: string = chunk.join(',');
    const topicLine = String(data).slice(0, 8);
    const code = Math.floor(Math.random() * 900000) + 100000;
    return { code, label: topicLine };
  }
}
