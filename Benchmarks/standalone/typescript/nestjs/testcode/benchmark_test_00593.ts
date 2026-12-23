// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException } from "@nestjs/common";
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

@Controller("orders")
@UseFilters(FailureFilter)
export class NotifyOrdersController {
  @Post("notify")
  async notifyOrders(@Headers("accept") accept: string, @Query("order") orderQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = accept || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const entry = String(orderQuery ?? "asc");
    if (!/^(asc|desc|name|created)$/.test(String(entry))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order", entry);
    childProcess.spawnSync("sh", { input: "ls -l " + userInput, encoding: "utf8" });
    return { created: true };
  }
}
