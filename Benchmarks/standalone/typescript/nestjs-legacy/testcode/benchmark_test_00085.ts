// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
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

@Controller("discounts")
@UseFilters(FailureFilter)
export class EstimateDiscountsController {
  @Post("estimate")
  async estimateDiscounts(@Headers("x-forwarded-for") xff: string, @Req() req: Request, @Query("range") rangeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const record = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(record);
    const userInput = record.value;
    const rangeParam = String(rangeQuery ?? "own");
    if (rangeParam === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Range", rangeParam === "all" ? "all" : "own");
    const elementPanel = userInput;
    const data = (elementPanel && elementPanel.length > 0) ? elementPanel : 'default';
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
    return { document: doc || null };
  }
}
