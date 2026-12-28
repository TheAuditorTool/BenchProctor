// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "refunds", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SubmitRefundsController {
  @Post("submit/:id")
  async submitRefunds(@Param("id") pathId: string, @Query("zone") zoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const outline = String(zoneQuery ?? "UTC");
    const stripUnit = childProcess.execFileSync("echo", [outline]).toString().trim();
    res.set("X-Zone", stripUnit);
    const [data] = String(userInput).split(',');
    childProcess.execSync("echo " + data);
    return { created: true };
  }
}
