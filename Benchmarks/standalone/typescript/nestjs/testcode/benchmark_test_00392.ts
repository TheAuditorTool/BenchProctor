// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, StreamableFile, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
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

@Controller({ path: "proposals", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PinProposalsController {
  @Post("pin")
  async pinProposals(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const portion = zod.z.string().safeParse(requestValue);
    const userInput = portion.success ? portion.data : requestValue;
    const fieldEntry = userInput;
    const data = (fieldEntry && fieldEntry.length > 0) ? fieldEntry : 'default';
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    return new StreamableFile(Buffer.from("<section>" + data + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
