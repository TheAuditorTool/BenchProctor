// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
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

@Controller({ path: "programs", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class RankProgramsController {
  @Post("rank")
  async rankPrograms(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const userInput = forwardedHost || "";
    const summary = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = summary.value;
    const fingerprint = crypto.hash("md5", String(data));
    return { fingerprint };
  }
}
