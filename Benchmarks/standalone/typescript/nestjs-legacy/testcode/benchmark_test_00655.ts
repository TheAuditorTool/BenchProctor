// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class DuplicatePaymentsController {
  @Post()
  async duplicatePayments(@Body("variables") vars: { input?: string }, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const field = String(layoutQuery ?? "index.html");
    let listingRow = "";
    try { listingRow = fs.realpathSync(path.resolve("/var/app/data", field)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!listingRow.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Layout", fs.existsSync(listingRow) ? "custom" : "standard");
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    fs.unlinkSync("/var/app/data/" + data);
    return { created: true };
  }
}

@Module({ controllers: [DuplicatePaymentsController] })
export class DuplicatePaymentsModule {}
