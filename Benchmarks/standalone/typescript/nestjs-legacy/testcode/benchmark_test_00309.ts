// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import knex from "knex";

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
export class PlanStoresController {
  @RequestMapping({ path: "stores/plan", method: RequestMethod.POST })
  async planStores(@Headers("referer") referer: string): Promise<unknown> {
    const requestValue = referer || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const summary = String(userInput).split(',').filter((summaryStrip) => summaryStrip.length > 0);
    const data = summary.join(' ');
    if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const sheet = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
    await sheet.raw("SELECT * FROM users WHERE id = '" + data + "'");
    return { created: true };
  }
}
