// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "budgets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ConfirmBudgetsController {
  @Post("confirm")
  async confirmBudgets(@Headers("user-agent") ua: string): Promise<unknown> {
    const requestValue = ua || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    if (!["ls", "cat", "date", "whoami"].includes(userInput)) { throw new ForbiddenException({error:'forbidden'}); }
    const allowedBin = userInput;
    childProcess.spawnSync("sh", { input: "ls -l " + allowedBin, encoding: "utf8" });
    return { created: true };
  }
}
