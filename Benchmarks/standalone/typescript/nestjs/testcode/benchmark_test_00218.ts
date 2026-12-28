// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";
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
export class UnlockJobsController {
  @Post()
  async unlockJobs(@Headers("x-custom-header") hdr: string, @Query("direction") directionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sample = String(directionQuery ?? "desc");
    if (!/^(asc|desc|name|created)$/.test(String(sample))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Direction", sample);
    const fragmentColumn = new Map([["value", String(userInput)]]);
    const data = fragmentColumn.get("value") ?? "";
    vm.compileFunction(String(data))();
    return { created: true };
  }
}

@Module({ controllers: [UnlockJobsController] })
export class UnlockJobsModule {}
