// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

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

@Controller({ path: "rewards", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CloseRewardsController {
  @Post("close")
  async closeRewards(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const [data] = String(userInput).split(',');
    const quantity = parseInt(String(data), 10);
    const totalCents = quantity * 1999;
    if (!(totalCents >= -2147483648 && totalCents <= 2147483647)) { throw new BadRequestException({ error: "result out of range" }); }
    return { quantity, totalCents };
  }
}
