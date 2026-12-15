// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";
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

@Controller()
@UseFilters(FailureFilter)
export class FinalizeProgramsController {
  @Post()
  async finalizePrograms(@Body("item") item: { value?: string }, @Query("page") pageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = item?.value || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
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
    let data;
    try { data = JSON.parse(userInput).value || userInput; }
    catch (e) { data = userInput; }
    const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
    xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
    return { created: true };
  }
}

@Module({ controllers: [FinalizeProgramsController] })
export class FinalizeProgramsModule {}
