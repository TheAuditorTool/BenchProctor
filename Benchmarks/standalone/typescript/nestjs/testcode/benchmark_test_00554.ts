// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "prices", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SummarizePricesController {
  @Post("summarize")
  async summarizePrices(@Body("variables") vars: { input?: string }, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const stripSheet = String(layoutQuery ?? "index.html");
    const panelRecord = path.resolve("/var/app/data", stripSheet);
    if (!panelRecord.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Layout", fs.existsSync(panelRecord) ? "custom" : "standard");
    const noticeStack: string[] = [];
    noticeStack.push(String(userInput));
    const data = noticeStack.join("");
    const checkedPath = "/var/app/data/" + path.basename(data);
    fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
    return { created: true };
  }
}
