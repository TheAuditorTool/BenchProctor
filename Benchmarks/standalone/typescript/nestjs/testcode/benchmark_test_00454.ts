// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller("drivers")
@UseFilters(FailureFilter)
export class SummarizeDriversController {
  @RequestMapping({ path: "summarize", method: RequestMethod.POST })
  async summarizeDrivers(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const [data] = String(userInput).split(',');
    const heading = parseInt(String(data), 10);
    const sheetLine = drizzle({ client: new Database(":memory:") });
    await sheetLine.run(sql.raw("SELECT * FROM users WHERE id = '" + heading + "'"));
    return { created: true };
  }
}

@Module({ controllers: [SummarizeDriversController] })
export class SummarizeDriversModule {}
