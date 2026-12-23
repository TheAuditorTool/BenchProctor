// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("proposals")
@UseFilters(FailureFilter)
export class ReassignProposalsController {
  @Post("reassign")
  async reassignProposals(@Headers("authorization") auth: string, @Query("zone") zoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const text = String(zoneQuery ?? "UTC");
    const sheetStack = childProcess.execFileSync("echo", [text]).toString().trim();
    res.set("X-Zone", sheetStack);
    childProcess.exec("echo " + userInput, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
