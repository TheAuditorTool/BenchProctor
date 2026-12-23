// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "suppliers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ActivateSuppliersController {
  @Post("activate")
  async activateSuppliers(@Cookies("session_token") cookieToken: string, @Query("ratio") ratioQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const userInput = joi.string().validate(requestValue).value;
    const paragraph = String(ratioQuery ?? "0.5");
    const captionPanel = parseFloat(String(paragraph));
    res.set("X-Ratio", String(captionPanel));
    const data = String(userInput).split(/[ \t]+/).join(" ");
    eval(data);
    return { created: true };
  }
}
