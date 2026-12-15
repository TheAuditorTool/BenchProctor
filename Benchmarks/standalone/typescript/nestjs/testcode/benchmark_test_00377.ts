// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("articles")
@UseFilters(FailureFilter)
export class MergeArticlesController {
  @RequestMapping({ path: "merge", method: RequestMethod.POST })
  async mergeArticles(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = nodeUtil.format("%s", userInput);
    const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
    return fileContent;
  }
}

@Module({ controllers: [MergeArticlesController] })
export class MergeArticlesModule {}
