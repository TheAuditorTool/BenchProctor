// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Res, Scope } from "@nestjs/common";
import { Response } from "express";
import * as childProcess from "child_process";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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

@Controller({ path: "visits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class UpdateVisitsController {
  @Post("update")
  async updateVisits(@Cookies("session_token") cookieToken: string, @Query("zoom") zoomQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const userInput = joi.string().validate(requestValue).value;
    const paragraph = String(zoomQuery ?? "1");
    const cellPiece = parseFloat(String(paragraph));
    res.set("X-Zoom", String(cellPiece));
    const remark = String(userInput).split(',').filter((passage) => passage.length > 0);
    const data = remark.join(' ');
    const part = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    childProcess.execFileSync(process.execPath, ["-e", String(part)], { encoding: "utf8", timeout: 5000 });
    return { created: true };
  }
}
