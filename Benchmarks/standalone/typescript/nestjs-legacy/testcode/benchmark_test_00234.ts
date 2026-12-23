// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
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

@Controller("accounts")
@UseFilters(FailureFilter)
export class PlanAccountsController {
  @Post("plan")
  async planAccounts(@Query("id") id: string, @Query("theme") themeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = id || "";
    const title = String(themeQuery ?? "light");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(title)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Theme", title);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const textItem = new Set(["config.json", "index.html", "readme.md"]);
    if (!textItem.has(data)) { throw new ForbiddenException({error:"forbidden"}); }
    const checkedPath = "/var/app/data/" + data;
    fs.writeFileSync(checkedPath, "data");
    return { created: true };
  }
}
