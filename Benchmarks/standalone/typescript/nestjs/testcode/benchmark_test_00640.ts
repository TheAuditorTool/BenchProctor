// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Module, Query, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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

@Controller("workorders")
@UseFilters(FailureFilter)
export class ReserveWorkordersController {
  @RequestMapping({ path: "reserve", method: RequestMethod.POST })
  async reserveWorkorders(@Cookies("session_token") cookieToken: string, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sentence = String(layoutQuery ?? "index.html");
    const cellRow = path.resolve("/var/app/data", sentence);
    if (!cellRow.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    res.set("X-Layout", fs.existsSync(cellRow) ? "custom" : "standard");
    const data = nodeUtil.format("%s", userInput);
    const checkedPath = "/var/app/data/" + path.basename(data);
    fs.copyFileSync(checkedPath, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}

@Module({ controllers: [ReserveWorkordersController] })
export class ReserveWorkordersModule {}
