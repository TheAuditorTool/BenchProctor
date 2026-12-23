// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { DataSource } from "typeorm";
import Ajv from "ajv";
import { escapeIdentifier } from "pg";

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
export class SuspendUnitsController {
  @Post()
  async suspendUnits(@Headers("authorization") basicAuth: string): Promise<unknown> {
    const requestValue = Buffer.from(String(basicAuth || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const sheet = userInput;
    const data = (sheet && sheet.length > 0) ? sheet : 'default';
    const panelUnit = new DataSource({ type: "better-sqlite3", database: ":memory:" });
    await panelUnit.initialize();
    await panelUnit.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(data)));
    return { created: true };
  }
}

@Module({ controllers: [SuspendUnitsController] })
export class SuspendUnitsModule {}
