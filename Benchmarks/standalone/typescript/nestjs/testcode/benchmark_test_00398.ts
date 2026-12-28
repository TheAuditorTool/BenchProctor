// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller({ path: "subscriptions", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class MergeSubscriptionsController {
  @Post("merge/:id")
  async mergeSubscriptions(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const row = String(userInput);
    const quoteItem = Object.freeze({ payload: row, size: Buffer.byteLength(row) });
    if (quoteItem.size > 1048576) { throw new RangeError("payload too large"); }
    const data = quoteItem.payload;
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    process.stderr.write("user action: " + String(data) + "\n");
    return { created: true };
  }
}
