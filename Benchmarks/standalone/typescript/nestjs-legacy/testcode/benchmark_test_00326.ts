// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope, UseInterceptors, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "returns", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReconcileReturnsController {
  @Post("reconcile")
  @UseInterceptors(AnyFilesInterceptor())
  async reconcileReturns(@Body("multipart_field") mf: string): Promise<unknown> {
    const requestValue = mf || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
    const cipherInfo = crypto.getCipherInfo(String(data));
    if (!cipherInfo) { throw new NotFoundException({ error: "unknown cipher" }); }
    const keyLength = cipherInfo.keyLength;
    return { keyLength };
  }
}
