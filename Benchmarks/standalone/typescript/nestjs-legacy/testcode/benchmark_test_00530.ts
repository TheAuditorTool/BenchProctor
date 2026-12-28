// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller("branches")
@UseFilters(FailureFilter)
export class UpdateBranchesController {
  @Post("update")
  async updateBranches(@Body("item") item: { value?: string }): Promise<unknown> {
    const userInput = item?.value || "";
    childProcess.spawnSync("sh", { input: "ls -l " + userInput, encoding: "utf8" });
    return { created: true };
  }
}
