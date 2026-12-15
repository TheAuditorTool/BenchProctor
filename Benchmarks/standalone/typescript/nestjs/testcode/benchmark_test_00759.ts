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

@Controller({ path: "claims", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleClaimsController {
  @Post("settle")
  async settleClaims(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const userInput = hdr || "";
    const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(userInput)).digest("hex");
    return { fingerprint };
  }
}
