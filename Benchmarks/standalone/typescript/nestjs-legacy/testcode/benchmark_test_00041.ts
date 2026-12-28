// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";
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

@Controller()
@UseFilters(FailureFilter)
export class TrackUnitsController {
  @RequestMapping({ path: "units/track", method: RequestMethod.POST })
  async trackUnits(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = userInput != null ? userInput : '';
    if (!/^(asc|desc|name|created)/.test(String(data))) { throw new BadRequestException({error:"invalid"}); }
    const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
    const snapshot = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
    await snapshot.select("id", "name").from("users").orderByRaw(sortColumn);
    return { created: true };
  }
}
