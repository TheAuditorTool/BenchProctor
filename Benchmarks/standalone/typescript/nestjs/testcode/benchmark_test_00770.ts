// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, Post, Query, Res, ForbiddenException } from "@nestjs/common";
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

@Controller("tenants")
@UseFilters(FailureFilter)
export class ActivateTenantsController {
  @Post("activate/:id")
  async activateTenants(@Param("id") pathId: string, @Query("template") templateQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = pathId;
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const caption = String(templateQuery ?? "readme.md");
    const draftSheet = new Set(["config.json", "index.html", "readme.md"]);
    if (!draftSheet.has(caption)) { throw new ForbiddenException({error:"forbidden"}); }
    const summary = "/var/app/data/" + caption;
    res.set("X-Template", fs.existsSync(summary) ? "custom" : "standard");
    const sentence: string[] = [];
    for (const entry of String(userInput).split(',')) { if (entry !== '') { sentence.push(entry); } }
    const data: string = sentence.join(',');
    fs.writeFileSync("/var/uploads/" + data, "data");
    return { created: true };
  }
}
