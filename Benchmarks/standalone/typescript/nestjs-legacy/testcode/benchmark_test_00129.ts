// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "plans", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PrioritizePlansController {
  @Post("prioritize")
  @UseInterceptors(AnyFilesInterceptor())
  async prioritizePlans(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
    const data: string = parts.join(',');
    const quantity = parseInt(String(data), 10);
    const totalCents = Math.imul(quantity, 1999);
    if (totalCents !== quantity * 1999) { throw new BadRequestException({ error: "result out of range" }); }
    return { quantity, totalCents };
  }
}
