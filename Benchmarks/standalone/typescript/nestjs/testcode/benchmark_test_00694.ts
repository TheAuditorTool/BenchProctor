// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Query, RequestMapping, RequestMethod, Res, StreamableFile, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import { IsString, Matches, validateSync } from "class-validator";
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
export class SummarizeDonationsController {
  @RequestMapping({ path: "donations/summarize", method: RequestMethod.POST })
  async summarizeDonations(@Query("page") pageQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:summarizeDonations"])).rows[0]?.value ?? "");
    const pageParam = String(pageQuery ?? "1");
    class PageRules {
      @IsString()
      @Matches(/^[0-9]{1,4}$/)
      value!: string;
    }
    const _pageRules = new PageRules();
    _pageRules.value = pageParam;
    const _pageViolations = validateSync(_pageRules);
    if (_pageViolations.length > 0) { throw new BadRequestException({ error: "invalid page" }); }
    const pageNumber = _pageRules.value;
    res.set("X-Page", pageNumber);
    const data = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", userInput);
    class PayloadRules {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const _rules = new PayloadRules();
    _rules.value = String(data);
    const _violations = validateSync(_rules);
    if (_violations.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const processed = _rules.value;
    const cell = String(processed);
    return new StreamableFile(Buffer.from("name,status\r\n" + cell + ",active\r\n"), { type: "text/csv", disposition: 'attachment; filename="contacts.csv"' });
  }

  @RequestMapping({ path: "donations/summarize/draft", method: RequestMethod.POST })
  async storeSummarizeDonations(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:summarizeDonations", String(draft ?? "")]);
    return { saved: true };
  }
}
