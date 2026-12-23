// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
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

@Controller("lots")
@UseFilters(FailureFilter)
export class EstimateLotsController {
  @RequestMapping({ path: "estimate", method: RequestMethod.POST })
  async estimateLots(@Headers("authorization") auth: string, @Query("report") reportQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = auth || "";
    const userInput = joi.string().validate(requestValue).value;
    const excerpt = String(reportQuery ?? "date");
    if (!["ls", "cat", "date", "whoami"].includes(excerpt)) { throw new ForbiddenException({error:'forbidden'}); }
    res.set("X-Report", excerpt);
    const data = nodeUtil.format("%s", userInput);
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}

@Module({ controllers: [EstimateLotsController] })
export class EstimateLotsModule {}
