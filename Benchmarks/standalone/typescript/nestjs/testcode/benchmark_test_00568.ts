// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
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

@Controller("customers")
@UseFilters(FailureFilter)
export class ActivateCustomersController {
  @RequestMapping({ path: "activate", method: RequestMethod.POST })
  async activateCustomers(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:activateCustomers"])).rows[0]?.value ?? "");
    const sheet: string[] = [];
    const restateItem = (pieceStack: string): void => { sheet.push(pieceStack); };
    String(userInput).split("\n").forEach(restateItem);
    const data: string = sheet.join("\n");
    if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    fs.appendFileSync("report.csv", data + ",ok\n");
    return { status: "ok" };
  }

  @RequestMapping({ path: "activate/draft", method: RequestMethod.POST })
  async storeActivateCustomers(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:activateCustomers", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ActivateCustomersController] })
export class ActivateCustomersModule {}
