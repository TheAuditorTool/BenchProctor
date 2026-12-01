// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, ForbiddenException } from "@nestjs/common";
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

@Controller("benchmark")
@UseFilters(FailureFilter)
export class BenchmarkController {
  @Post("BenchmarkTest00283")
  async BenchmarkTest00283(@Body("field") field: string): Promise<unknown> {
    const userInput = field || "";
    if (!["ls", "cat", "date", "whoami"].includes(userInput)) { throw new ForbiddenException({error:'forbidden'}); }
    const allowedBin = userInput;
    childProcess.exec("echo " + allowedBin, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
