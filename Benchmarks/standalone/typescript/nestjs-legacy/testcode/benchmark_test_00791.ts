// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "batches", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ExtendBatchesController {
  @Post("extend")
  async extendBatches(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const userInput = hdr || "";
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const urandomFd = fs.openSync("/dev/urandom", "r");
    const entropyBytes = Buffer.alloc(16);
    fs.readSync(urandomFd, entropyBytes, 0, 16, null);
    fs.closeSync(urandomFd);
    const token = Array.from(entropyBytes, (b: number) => alphabet[b % alphabet.length]).join("") + "-" + String(userInput).slice(0, 8);
    return { token };
  }
}
