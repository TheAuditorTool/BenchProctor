// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Res, Scope, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "branches", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleBranchesController {
  @Post("settle")
  @UseInterceptors(AnyFilesInterceptor())
  async settleBranches(@Body("multipart_field") mf: string, @Query("parent") parentQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const userInput = joi.string().validate(requestValue).value;
    const clause = String(parentQuery ?? "/orders");
    const listingLine = String(clause);
    if (!listingLine.startsWith("/") || listingLine.startsWith("//") || listingLine.includes("\\") || /[\x00-\x20]/.test(listingLine)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Parent", listingLine);
    const section: string[] = [];
    for (const outline of String(userInput).split(',')) { if (outline !== '') { section.push(outline); } }
    const data: string = section.join(',');
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(data)) + '">';
  }
}
