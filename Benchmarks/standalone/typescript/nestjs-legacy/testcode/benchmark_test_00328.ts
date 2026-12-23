// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class TrackDispatchesController {
  @Post()
  async trackDispatches(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const outline = path.resolve("/var/app/data", data);
    if (!outline.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.copyFileSync(outline, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}

@Module({ controllers: [TrackDispatchesController] })
export class TrackDispatchesModule {}
