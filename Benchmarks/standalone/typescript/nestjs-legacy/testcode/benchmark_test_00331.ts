// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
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

@Controller("jobs")
@UseFilters(FailureFilter)
export class UnlockJobsController {
  @Post("unlock")
  async unlockJobs(@Headers("x-forwarded-for") xff: string, @Query("region") regionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const section = String(regionQuery ?? "eu");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(section)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Region", section);
    const data = nodeUtil.format("%s", userInput);
    const checkedPath = "/var/app/data/" + path.basename(data);
    fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
