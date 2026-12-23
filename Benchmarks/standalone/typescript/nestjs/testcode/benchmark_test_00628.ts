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

@Controller({ path: "contracts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PinContractsController {
  @Post("pin")
  async pinContracts(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const userInput = hdr || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const cell = crypto.getRandomValues(new Uint8Array(16));
    const extentBatch = Buffer.from(cell);
    const token = extentBatch.toString("hex") + "-" + String(data).slice(0, 8);
    return { token };
  }
}
