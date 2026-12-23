// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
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

@Controller("workorders")
@UseFilters(FailureFilter)
export class FinalizeWorkordersController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  async finalizeWorkorders(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeWorkorders"])).rows[0]?.value ?? "");
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    let profile;
    try { profile = JSON.parse(String(data)); } catch (e) { throw new BadRequestException({ error: "malformed profile" }); }
    const city = profile.address.city.toUpperCase();
    return { city };
  }

  @RequestMapping({ path: "finalize/draft", method: RequestMethod.POST })
  async storeFinalizeWorkorders(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeWorkorders", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [FinalizeWorkordersController] })
export class FinalizeWorkordersModule {}
