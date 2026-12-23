// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post } from "@nestjs/common";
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

@Controller("portfolios")
@UseFilters(FailureFilter)
export class ResumePortfoliosController {
  @Post("resume")
  async resumePortfolios(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumePortfolios"])).rows[0]?.value ?? "");
    const segment = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = segment.value;
    const paragraphPage = String(data).slice(0, 8);
    const chunk = Math.floor(Math.random() * 900000) + 100000;
    return { code: chunk, label: paragraphPage };
  }

  @Post("resume/draft")
  async storeResumePortfolios(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumePortfolios", String(draft ?? "")]);
    return { saved: true };
  }
}
