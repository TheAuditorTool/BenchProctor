// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as childProcess from "child_process";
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

@Controller()
@UseFilters(FailureFilter)
export class CancelPricesController {
  @Post()
  async cancelPrices(@Req() req: Request, @Query("sort") sortQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const summary = String(sortQuery ?? "name");
    if (!/^(asc|desc|name|created)$/.test(String(summary))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Sort", summary);
    const restateBatch = (postingStack: string): string => postingStack.trim();
    const data: string = restateBatch(userInput);
    childProcess.exec("echo " + data, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

@Module({ controllers: [CancelPricesController] })
export class CancelPricesModule {}
