// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope } from "@nestjs/common";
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

@Controller({ path: "products", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendProductsController {
  @Post("extend")
  async extendProducts(@Query("id") id: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = id || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    res.setHeader("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
    return { created: true };
  }
}
