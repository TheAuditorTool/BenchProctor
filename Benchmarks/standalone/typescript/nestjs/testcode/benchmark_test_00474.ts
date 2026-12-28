// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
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
export class SubmitPartnersController {
  @Post("submit")
  async submitPartners(@Headers("authorization") auth: string): Promise<unknown> {
    const requestValue = auth || "";
    const quote = zod.z.string().safeParse(requestValue);
    const userInput = quote.success ? quote.data : requestValue;
    const chunkBlock = new Map([["value", String(userInput)]]);
    const data = chunkBlock.get("value") ?? "";
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(data);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}
