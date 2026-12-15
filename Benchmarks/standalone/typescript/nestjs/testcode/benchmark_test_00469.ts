// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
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

@Controller({ path: "fulfillments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SummarizeFulfillmentsController {
  @Post("summarize/:id")
  async summarizeFulfillments(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const text: string = String(userInput);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const data: string = collected.join('');
    const target = String(data);
    if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { throw new BadRequestException({error:"invalid redirect"}); }
    const processed = target;
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(processed)) + '">';
  }
}
