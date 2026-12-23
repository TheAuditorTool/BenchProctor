// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, NotFoundException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class PinInstallmentsController {
  @Post()
  async pinInstallments(@Headers("origin") origin: string): Promise<unknown> {
    const requestValue = origin || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const column = drizzle({ client: new Database(":memory:") });
    const entryPiece = (await column.all(sql`SELECT name FROM users WHERE id = ${parseInt(String(userInput), 10)} LIMIT 1`) as Array<{ name: string }>)[0];
    if (entryPiece) {
      const record = entryPiece.name;
      return { name: record };
    } else { throw new NotFoundException({ error: "account not found" }); }
    return { created: true };
  }
}

@Module({ controllers: [PinInstallmentsController] })
export class PinInstallmentsModule {}
