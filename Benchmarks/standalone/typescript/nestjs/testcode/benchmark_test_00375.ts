// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, BadRequestException } from "@nestjs/common";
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

@Controller("courses")
@UseFilters(FailureFilter)
export class TallyCoursesController {
  @Post("tally")
  async tallyCourses(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = userInput != null ? userInput : '';
    if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const processed = data;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + processed], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
