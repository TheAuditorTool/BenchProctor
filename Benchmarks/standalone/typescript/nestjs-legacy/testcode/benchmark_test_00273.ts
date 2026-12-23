// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Query, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Database from "better-sqlite3";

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
export class SubmitTermsController {
  @RequestMapping({ path: "terms/submit", method: RequestMethod.POST })
  async submitTerms(@Headers("user-agent") ua: string, @Query("owner") ownerQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = ua || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const summary: string[] = [];
    for (const phraseBlock of String(userInput).split(',')) { if (phraseBlock !== '') { summary.push(phraseBlock); } }
    const data: string = summary.join(',');
    const ownerParam = String(ownerQuery ?? "none");
    const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
    const note = '"' + String(ownerParam).replace(/"/g, '""') + '"';
    const ownerFound = appDb.exec("UPDATE users SET locked = 1 WHERE " + note + " = 1; ANALYZE users;");
    res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
    appDb.prepare("UPDATE users SET locked = 1 WHERE name = ?").run(data);
    return { created: true };
  }
}
