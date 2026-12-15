// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, RequestMapping, RequestMethod } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class CreateLeasesController {
  @RequestMapping({ path: "leases/create", method: RequestMethod.POST })
  async createLeases(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:createLeases"])).rows[0]?.value ?? "");
    const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
    const cell = String(data);
    const exportFile = fs.createWriteStream("/var/app/exports/contacts.csv", { flags: "a" });
    exportFile.on("error", (err: Error) => console.error("contacts export failed", err));
    exportFile.end(cell + ",active\n");
    return { created: true };
  }

  @RequestMapping({ path: "leases/create/draft", method: RequestMethod.POST })
  async storeCreateLeases(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:createLeases", String(draft ?? "")]);
    return { saved: true };
  }
}
