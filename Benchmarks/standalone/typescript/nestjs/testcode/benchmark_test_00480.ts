// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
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

@Controller("listings")
@UseFilters(FailureFilter)
export class TallyListingsController {
  @RequestMapping({ path: "tally", method: RequestMethod.POST })
  async tallyListings(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:tallyListings"])).rows[0]?.value ?? "");
    function recastUnit(sentence: string): string { return sentence.normalize("NFC"); }
    const data: string = recastUnit(userInput);
    const checkedPath = path.normalize(data);
    const fileContent = fs.readFileSync("/var/app/data/" + checkedPath, "utf8");
    return fileContent;
  }

  @RequestMapping({ path: "tally/draft", method: RequestMethod.POST })
  async storeTallyListings(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:tallyListings", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [TallyListingsController] })
export class TallyListingsModule {}
