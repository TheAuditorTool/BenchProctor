// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Req } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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
export class PrioritizeVehiclesController {
  @Post()
  async prioritizeVehicles(@Headers("authorization") auth: string, @Req() req: Request): Promise<unknown> {
    const userInput = auth || "";
    const row = userInput;
    const data = (row && row.length > 0) ? row : 'default';
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    const removed = await _knex("resources").where({ id: String(data), owner: String((req.session && req.session.user) || "") }).del();
    return { removed };
  }
}

@Module({ controllers: [PrioritizeVehiclesController] })
export class PrioritizeVehiclesModule {}
