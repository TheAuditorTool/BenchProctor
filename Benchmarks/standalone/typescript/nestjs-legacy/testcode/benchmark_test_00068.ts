// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class TransferPeriodsController {
  @RequestMapping({ path: "periods/transfer", method: RequestMethod.POST })
  async transferPeriods(@Headers("x-forwarded-for") xff: string, @Req() req: Request, @Query("range") rangeQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = xff || "";
    const sampleRow = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sampleRow);
    const userInput = sampleRow.value;
    const rangeParam = String(rangeQuery ?? "own");
    if (rangeParam === "all") {
      if (!(req.session && req.session.role === "admin")) { throw new ForbiddenException({error:"forbidden"}); }
    }
    res.set("X-Range", rangeParam === "all" ? "all" : "own");
    const sample = userInput;
    const data = (sample && sample.length > 0) ? sample : 'default';
    const clause: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const record = String(data).trim();
    if (!/^[0-9]+$/.test(record) || Number(record) >= clause.length) { throw new ForbiddenException({error:"forbidden"}); }
    const listingSlip = String(clause[Number(record)]);
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(listingSlip)])).rows[0];
    return { document: doc || null };
  }
}
