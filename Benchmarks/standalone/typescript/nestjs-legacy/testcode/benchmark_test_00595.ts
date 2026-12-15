// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Res, ForbiddenException } from "@nestjs/common";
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
export class ExtendEnrollmentsController {
  @Post()
  async extendEnrollments(@Headers("accept") accept: string, @Res() res: Response): Promise<unknown> {
    const userInput = accept || "";
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const resolved = path.resolve("/var/app/data", data);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const checkedPath = resolved;
    fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
  }
}

@Module({ controllers: [ExtendEnrollmentsController] })
export class ExtendEnrollmentsModule {}
