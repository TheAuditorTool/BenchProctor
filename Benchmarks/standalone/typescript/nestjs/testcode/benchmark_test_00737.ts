// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";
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
export class ResumeTasksController {
  @RequestMapping({ path: "tasks/resume", method: RequestMethod.POST })
  async resumeTasks(@Headers("x-forwarded-host") forwardedHost: string): Promise<unknown> {
    const requestValue = forwardedHost || "";
    const userInput = joi.string().validate(requestValue).value;
    const data = userInput != null ? userInput : '';
    const record = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
    const blockField = (await record.select("name").from("users").where({ id: parseInt(String(data), 10) }).first())!.name;
    return { name: blockField };
  }
}
