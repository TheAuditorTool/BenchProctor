// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as nodeUtil from "util";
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

@Controller({ path: "lots", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TallyLotsController {
  @Post("tally")
  async tallyLots(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const data = nodeUtil.format("%s", userInput);
    const note = new URLSearchParams(String(data)).get("token");
    if (note === null) { throw new BadRequestException({ error: "token missing" }); }
    const extentBlock = note.trim();
    return { token: extentBlock };
  }
}
