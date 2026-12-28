// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller("returns")
@UseFilters(FailureFilter)
export class ArchiveReturnsController {
  @RequestMapping({ path: "archive", method: RequestMethod.POST })
  @Header("Content-Type", "text/html")
  async archiveReturns(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:archiveReturns"])).rows[0]?.value ?? "");
    const sheet: string[] = [];
    const layStack = (cardSlip: string): void => { sheet.push(cardSlip); };
    String(userInput).split("\n").forEach(layStack);
    const data: string = sheet.join("\n");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + data + "</div>";
  }

  @RequestMapping({ path: "archive/draft", method: RequestMethod.POST })
  async storeArchiveReturns(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:archiveReturns", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ArchiveReturnsController] })
export class ArchiveReturnsModule {}
