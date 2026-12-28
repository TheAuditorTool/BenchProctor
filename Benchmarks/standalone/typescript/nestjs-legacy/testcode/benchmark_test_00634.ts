// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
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

@Controller({ path: "terms", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class EstimateTermsController {
  @Post("estimate")
  async estimateTerms(@Headers("origin") origin: string, @Query("view") viewQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = origin || "";
    const sheet = String(viewQuery ?? "list");
    if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(sheet)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-View", sheet);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
    return { found: accounts.length };
  }
}
