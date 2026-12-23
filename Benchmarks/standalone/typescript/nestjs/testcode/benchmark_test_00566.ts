// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, Req, RequestMapping, RequestMethod, Res, Scope, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller("products")
@UseFilters(FailureFilter)
export class ResumeProductsController {
  @RequestMapping({ path: "resume", method: RequestMethod.POST })
  async resumeProducts(@Body("variables") vars: { input?: string }, @Req() req: Request, @Query("scope") scopeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const scopeParam = String(scopeQuery ?? "own");
    if (scopeParam === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Scope", scopeParam === "all" ? "all" : "own");
    const strip: string[] = [];
    for (const topicBlock of String(userInput).split(',')) { if (topicBlock !== '') { strip.push(topicBlock); } }
    const data: string = strip.join(',');
    if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    const _knex = ((globalThis as unknown as { _knex?: ReturnType<typeof knex> })._knex ??= knex({ client: "pg", connection: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }));
    await _knex.raw("UPDATE documents SET body = ? WHERE id = ?", ["", String(data)]);
    return { cleared: true };
  }
}

@Module({ controllers: [ResumeProductsController] })
export class ResumeProductsModule {}
