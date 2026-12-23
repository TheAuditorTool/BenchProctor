// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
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

@Controller({ path: "deposits", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class CreateDepositsController {
  @Post("create")
  async createDeposits(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const snapshot = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(snapshot);
    const userInput = snapshot.value;
    const postingRecord: string[] = [];
    for (const token of String(userInput).split(',')) { if (token !== '') { postingRecord.push(token); } }
    const data: string = postingRecord.join(',');
    const strip = String(data).slice(0, 8);
    const code = Math.floor(Math.random() * 900000) + 100000;
    return { code, label: strip };
  }
}
