// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { IsString, Matches, validateSync } from "class-validator";
import { FileInterceptor } from "@nestjs/platform-express";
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
export class ListPartnersController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async listPartners(@UploadedFile() file: Express.Multer.File, @Query("page") pageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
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
    const fields = new Map([["value", String(userInput)]]);
    const data = fields.get("value") ?? "";
    const cell = String(data);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}

@Module({ controllers: [ListPartnersController] })
export class ListPartnersModule {}
