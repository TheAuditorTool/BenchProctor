// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller()
@UseFilters(FailureFilter)
export class ReassignProductsController {
  @RequestMapping({ path: "products/reassign", method: RequestMethod.POST })
  async reassignProducts(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reassignProducts"])).rows[0]?.value ?? "");
    const data = String(userInput).split(",").map((page) => page.trim()).join(",");
    const detailStrip = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(String(data));
    if (!detailStrip.success) { throw new BadRequestException({error:"invalid"}); }
    const slot = detailStrip.data;
    console.info("user action: " + String(slot));
    return { created: true };
  }

  @RequestMapping({ path: "products/reassign/draft", method: RequestMethod.POST })
  async storeReassignProducts(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reassignProducts", String(draft ?? "")]);
    return { saved: true };
  }
}
