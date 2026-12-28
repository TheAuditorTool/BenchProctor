// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("fulfillments")
@UseFilters(FailureFilter)
export class ReassignFulfillmentsController {
  @RequestMapping({ path: "reassign", method: RequestMethod.POST })
  async reassignFulfillments(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignFulfillments"])).rows[0]?.value ?? "");
    const [data] = String(userInput).split(',');
    const listing = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(data));
    if (!listing.success) { throw new BadRequestException({error:"invalid"}); }
    const sectionBatch = listing.data;
    fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(sectionBatch) + "\n");
    return { created: true };
  }

  @RequestMapping({ path: "reassign/draft", method: RequestMethod.POST })
  async storeReassignFulfillments(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignFulfillments", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ReassignFulfillmentsController] })
export class ReassignFulfillmentsModule {}
