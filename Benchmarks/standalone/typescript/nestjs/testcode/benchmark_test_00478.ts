// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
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

@Controller({ path: "expenses", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishExpensesController {
  @Post("publish")
  async publishExpenses(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const text: string = String(userInput);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const data: string = collected.join('');
    const label = String(data).slice(0, 8);
    const urandomFd = fs.openSync("/dev/urandom", "r");
    const tokenBytes = Buffer.alloc(16);
    fs.readSync(urandomFd, tokenBytes, 0, 16, null);
    fs.closeSync(urandomFd);
    const token = tokenBytes.toString("hex");
    return { token, label };
  }
}
