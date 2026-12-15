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

@Controller({ path: "tickets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PauseTicketsController {
  @Post("pause")
  async pauseTickets(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const userInput = hdr || "";
    const data = String(userInput).replace(/\u0000/g, "");
    const label = String(data).slice(0, 8);
    const entropyArray = crypto.getRandomValues(new Uint8Array(4));
    const entropyBytes = Buffer.from(entropyArray);
    const code = 100000 + (entropyBytes.readUInt32BE(0) % 900000);
    return { code, label };
  }
}
