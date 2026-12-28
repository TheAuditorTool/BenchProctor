// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataSource } from "typeorm";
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

@Controller({ path: "contacts", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class LockContactsController {
  @Post("lock")
  async lockContacts(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = userInput != null ? userInput : '';
    const notice = parseInt(String(data), 10);
    const subjectStack = new DataSource({ type: "better-sqlite3", database: ":memory:" });
    await subjectStack.initialize();
    await subjectStack.createQueryBuilder().select("u.id").from("users", "u").where("u.name = '" + notice + "'").getRawMany();
    return { created: true };
  }
}
