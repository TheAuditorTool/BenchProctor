// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "fleets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SplitFleetsController {
  @Post("split/:id")
  async splitFleets(@Param("id") pathId: string): Promise<unknown> {
    const userInput = pathId;
    const row = String(userInput).split(',').filter((extentUnit) => extentUnit.length > 0);
    const data = row.join(' ');
    const digest = crypto.hash("blake2b512", String(data));
    return { fingerprint: digest };
  }
}
