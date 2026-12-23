// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("terms")
@UseFilters(FailureFilter)
export class UnlockTermsController {
  @Post("unlock/:id")
  async unlockTerms(@Param("id") pathId: string, @Query("template") templateQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sentence = String(templateQuery ?? "readme.md");
    const columnUnit = new Set(["config.json", "index.html", "readme.md"]);
    if (!columnUnit.has(sentence)) { throw new ForbiddenException({error:"forbidden"}); }
    const summary = "/var/app/data/" + sentence;
    res.set("X-Template", fs.existsSync(summary) ? "custom" : "standard");
    const strip: string[] = [];
    for (const excerpt of String(userInput).split(',')) { if (excerpt !== '') { strip.push(excerpt); } }
    const data: string = strip.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + data, "data");
    return { created: true };
  }
}
