// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";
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

@Controller()
@UseFilters(FailureFilter)
export class ReconcileCategoriesController {
  @RequestMapping({ path: "categories/reconcile", method: RequestMethod.POST })
  async reconcileCategories(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const presentPanel = (summary: string): string => summary.trim();
    const data: string = presentPanel(userInput);
    if (!/^(asc|desc|name|created)$/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const cardField = drizzle(new Database(":memory:"));
    await cardField.all(sql.raw("SELECT id, name FROM users ORDER BY " + data));
    return { created: true };
  }
}
