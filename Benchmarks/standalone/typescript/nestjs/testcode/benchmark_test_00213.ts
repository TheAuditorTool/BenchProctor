// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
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

@Controller("partners")
@UseFilters(FailureFilter)
export class RestorePartnersController {
  @RequestMapping({ path: "restore", method: RequestMethod.POST })
  async restorePartners(@Body("field") field: string): Promise<unknown> {
    const requestValue = field || "";
    const userInput = joi.string().validate(requestValue).value;
    const sectionLeaf: string[] = [];
    for (const fieldEntry of String(userInput).split(',')) { if (fieldEntry !== '') { sectionLeaf.push(fieldEntry); } }
    const data: string = sectionLeaf.join(',');
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}

@Module({ controllers: [RestorePartnersController] })
export class RestorePartnersModule {}
