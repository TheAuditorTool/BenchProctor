// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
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

@Controller({ path: "quotes", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class DuplicateQuotesController {
  @Post("duplicate")
  async duplicateQuotes(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = userInput != null ? userInput : '';
    const field = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(String(data));
    if (!field.success) { throw new BadRequestException({error:"invalid"}); }
    const draftUnit = field.data;
    fs.appendFileSync("report.csv", draftUnit + ",ok\n");
    return { status: "ok" };
  }
}
