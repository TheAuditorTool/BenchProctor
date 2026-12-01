// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, StreamableFile } from "@nestjs/common";
import { Response } from "express";
import isoDompurify from "isomorphic-dompurify";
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
  @Post("BenchmarkTest00025")
  async BenchmarkTest00025(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const userInput = xff || "";
    const data = `${userInput}`;
    const _clean = isoDompurify.sanitize(data);
    const processed = _clean;
    return new StreamableFile(Buffer.from("<section>" + processed + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
