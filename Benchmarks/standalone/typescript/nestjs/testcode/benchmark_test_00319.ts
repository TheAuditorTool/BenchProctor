// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("menus")
@UseFilters(FailureFilter)
export class ReviewMenusController {
  @RequestMapping({ path: "review", method: RequestMethod.POST })
  async reviewMenus(@Query("id") id: string): Promise<unknown> {
    const userInput = id || "";
    const data = nodeUtil.format("%s", userInput);
    const content = path.resolve("/var/app/data", data);
    if (!content.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(content);
    return { created: true };
  }
}

@Module({ controllers: [ReviewMenusController] })
export class ReviewMenusModule {}
