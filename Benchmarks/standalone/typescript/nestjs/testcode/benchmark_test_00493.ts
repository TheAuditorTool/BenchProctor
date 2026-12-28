// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, RequestMapping, RequestMethod, NotFoundException } from "@nestjs/common";
import { Response } from "express";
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
export class FinalizeFulfillmentsController {
  @RequestMapping({ path: "fulfillments/finalize", method: RequestMethod.POST })
  async finalizeFulfillments(@Headers("referer") referer: string): Promise<unknown> {
    const userInput = referer || "";
    const recastLot = (phrase: string): string => phrase.trim();
    const data: string = recastLot(userInput);
    const partLine = knex({ client: "sqlite3", connection: { filename: ":memory:" }, useNullAsDefault: true });
    const block = (await partLine.select("name").from("users").where({ id: parseInt(String(data), 10) }).first());
    if (!block) { throw new NotFoundException({ error: "account not found" }); }
    const sectionBatch = block.name;
    return { name: sectionBatch };
  }
}
