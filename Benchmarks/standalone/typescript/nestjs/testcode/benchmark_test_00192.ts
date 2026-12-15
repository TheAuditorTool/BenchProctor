// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Res, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "jobs", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ReopenJobsController {
  @Post("reopen/:id")
  async reopenJobs(@Param("id") pathId: string, @Res() res: Response): Promise<unknown> {
    const requestValue = pathId;
    const userInput = joi.string().validate(requestValue).value;
    const data = String(userInput).split(/[ \t]+/).join(" ");
    res.set("Refresh", "0; url=" + String(data)).end(); return;
  }
}
