// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller("prices")
@UseFilters(FailureFilter)
export class RatePricesController {
  @RequestMapping({ path: "rate", method: RequestMethod.POST })
  async ratePrices(@Cookies("session_token") cookieToken: string): Promise<unknown> {
    const userInput = cookieToken || "";
    const data = decodeURIComponent(userInput);
    const rowCard = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(data));
    if (!rowCard.success) { throw new BadRequestException({error:"invalid"}); }
    const quoteBatch = rowCard.data;
    childProcess.exec("echo " + quoteBatch, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

@Module({ controllers: [RatePricesController] })
export class RatePricesModule {}
