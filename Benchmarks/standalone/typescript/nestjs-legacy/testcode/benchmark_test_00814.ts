// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query } from "@nestjs/common";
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

@Controller("departments")
@UseFilters(FailureFilter)
export class UnlockDepartmentsController {
  @Post("unlock")
  async unlockDepartments(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const listing = new Map([["value", String(userInput)]]);
    const data = listing.get("value") ?? "";
    const recordCount = parseInt(String(data), 10);
    const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
    return { slots: offsets.length };
  }
}
