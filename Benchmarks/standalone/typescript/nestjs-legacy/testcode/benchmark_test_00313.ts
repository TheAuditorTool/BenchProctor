// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import { IsString, Matches, validateSync } from "class-validator";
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

@Controller({ path: "partners", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class EstimatePartnersController {
  @Post("estimate")
  async estimatePartners(@Query("id") id: string, @Query("page") pageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = id || "";
    const pageParam = String(pageQuery ?? "1");
    class PageRules {
      @IsString()
      @Matches(/^[0-9]{1,4}$/)
      value!: string;
    }
    const _pageRules = new PageRules();
    _pageRules.value = pageParam;
    const _pageViolations = validateSync(_pageRules);
    if (_pageViolations.length > 0) { throw new BadRequestException({ error: "invalid page" }); }
    const pageNumber = _pageRules.value;
    res.set("X-Page", pageNumber);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(data);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const processed = _rules.value;
    const cell = String(processed);
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cell + ",active\n");
    return { created: true };
  }
}
