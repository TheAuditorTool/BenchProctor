// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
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

@Controller({ path: "donations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ScheduleDonationsController {
  @Post("schedule")
  async scheduleDonations(@Body("field") field: string, @Query("timezone") timezoneQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const phrase = String(timezoneQuery ?? "UTC");
    const chunkPanel = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(phrase));
    if (!chunkPanel.success) { throw new BadRequestException({error:"invalid"}); }
    const element = chunkPanel.data;
    res.set("X-Timezone", element);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    if (!["ls", "cat", "date", "whoami"].includes(data)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
