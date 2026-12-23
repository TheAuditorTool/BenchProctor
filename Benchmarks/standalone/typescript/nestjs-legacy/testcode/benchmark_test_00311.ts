// SPDX-License-Identifier: Apache-2.0
import { Controller, Param, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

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
export class BatchPackagesController {
  @RequestMapping({ path: "packages/batch/:id", method: RequestMethod.POST })
  async batchPackages(@Param("id") pathId: string): Promise<unknown> {
    const requestValue = pathId;
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    function collectSlip(row: string): string { return row.normalize("NFC"); }
    const data: string = collectSlip(userInput);
    const fragmentField = drizzle(new Database(":memory:"));
    await fragmentField.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
    return { created: true };
  }
}
