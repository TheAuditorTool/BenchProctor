// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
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
export class DetailTimesheetsController {
  @RequestMapping({ path: "timesheets/detail", method: RequestMethod.POST })
  async detailTimesheets(@Cookies("session_token") cookieToken: string, @Query("label") labelQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = cookieToken || "";
    const extent = String(labelQuery ?? "daily");
    const remarkField = childProcess.execFileSync("echo", [extent]).toString().trim();
    res.set("X-Label", remarkField);
    const note = String(userInput).split(',').filter((block) => block.length > 0);
    const data = note.join(' ');
    childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
    return { created: true };
  }
}
