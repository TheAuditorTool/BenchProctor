// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Scope } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller({ path: "subscriptions", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UnlockSubscriptionsController {
  @Post("unlock")
  async unlockSubscriptions(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const checkedPath = path.normalize(data);
    fs.copyFileSync("/var/app/data/" + checkedPath, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
