// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";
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

@Controller("discounts")
@UseFilters(FailureFilter)
export class TallyDiscountsController {
  @Post("tally")
  async tallyDiscounts(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const _raw = userInput;
    const data = (_raw && _raw.length > 0) ? _raw : 'default';
    const _drizzle = drizzle(new Database(":memory:"));
    await _drizzle.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
    return { created: true };
  }
}
