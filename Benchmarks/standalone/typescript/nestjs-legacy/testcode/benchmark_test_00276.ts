// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "products", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class FinalizeProductsController {
  @Post("finalize")
  async finalizeProducts(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const cipherInfo = crypto.getCipherInfo(String(userInput));
    if (cipherInfo) {
      const keyLength = cipherInfo.keyLength;
      return { keyLength };
    } else { throw new NotFoundException({ error: "unknown cipher" }); }
    return { created: true };
  }
}
