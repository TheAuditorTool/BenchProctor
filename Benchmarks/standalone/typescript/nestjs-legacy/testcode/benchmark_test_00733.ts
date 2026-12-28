// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Database from "better-sqlite3";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "vendors", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SummarizeVendorsController {
  @Post("summarize")
  async summarizeVendors(@Req() req: Request, @Query("owner") ownerQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const userInput = joi.string().validate(requestValue).value;
    const remark: string[] = [];
    for (const summaryExtent of String(userInput).split(',')) { if (summaryExtent !== '') { remark.push(summaryExtent); } }
    const data: string = remark.join(',');
    const snapshot = String(ownerQuery ?? "none");
    const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
    const content = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(snapshot);
    res.set("X-Owner", Object.keys(content ?? {}).length > 0 ? "listed" : "new");
    appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
    return { created: true };
  }
}
