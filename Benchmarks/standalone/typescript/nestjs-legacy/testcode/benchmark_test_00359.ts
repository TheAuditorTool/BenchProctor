// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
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
  @Post("BenchmarkTest00359")
  async BenchmarkTest00359(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    if (!/^(asc|desc|name|created)$/.test(String(userInput))) { throw new BadRequestException({error:"invalid"}); }
    const processed = userInput;
    fs.unlinkSync("/var/app/data/" + processed);
    return { created: true };
  }
}
