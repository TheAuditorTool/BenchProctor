// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class ResumeArticlesController {
  @RequestMapping({ path: "articles/resume", method: RequestMethod.POST })
  async resumeArticles(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = `${userInput}`;
    if (!["ls", "cat", "date", "whoami"].includes(data)) { throw new ForbiddenException({error:'forbidden'}); }
    const allowedBin = data;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + allowedBin], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
