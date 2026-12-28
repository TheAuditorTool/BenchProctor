// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, StreamableFile, BadRequestException } from "@nestjs/common";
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

@Controller("milestones")
@UseFilters(FailureFilter)
export class FinalizeMilestonesController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  async finalizeMilestones(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeMilestones"])).rows[0]?.value ?? "");
    const adaptSheet = (memoEntry: string): string => memoEntry.trim();
    const data: string = adaptSheet(userInput);
    if (!/^[a-zA-Z0-9 _.#%',;:\/=()|+@!\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    const cell = String(data);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }

  @RequestMapping({ path: "finalize/draft", method: RequestMethod.POST })
  async storeFinalizeMilestones(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeMilestones", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [FinalizeMilestonesController] })
export class FinalizeMilestonesModule {}
