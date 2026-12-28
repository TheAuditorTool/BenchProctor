// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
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

@Controller({ path: "enrollments", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class BatchEnrollmentsController {
  @Post("batch")
  async batchEnrollments(@Body("field") field: string, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const excerpt = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(excerpt))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", excerpt);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
    return { created: true };
  }
}
