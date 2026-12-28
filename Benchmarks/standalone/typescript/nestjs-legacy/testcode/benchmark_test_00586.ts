// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, ForbiddenException } from "@nestjs/common";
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
export class PrioritizeGrantsController {
  @Post()
  async prioritizeGrants(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    let content = "";
    try { content = fs.realpathSync(path.resolve("/var/app/data", userInput)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!content.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", content);
    return { created: true };
  }
}

@Module({ controllers: [PrioritizeGrantsController] })
export class PrioritizeGrantsModule {}
