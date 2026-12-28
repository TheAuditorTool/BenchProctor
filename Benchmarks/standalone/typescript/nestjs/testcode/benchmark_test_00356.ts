// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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

@Controller({ path: "balances", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ListBalancesController {
  @Post("list")
  async listBalances(@Cookies("session_token") cookieToken: string, @Query("parent") parentQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const section = String(parentQuery ?? "/orders");
    const titleField = String(section);
    if (!titleField.startsWith("/") || titleField.startsWith("//") || titleField.includes("\\") || /[\x00-\x20]/.test(titleField)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Parent", titleField);
    const data = userInput != null ? userInput : '';
    res.status(302).set("Location", String(data)).end(); return;
  }
}
