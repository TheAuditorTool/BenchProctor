// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, Res } from "@nestjs/common";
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

@Controller("projects")
@UseFilters(FailureFilter)
export class ResumeProjectsController {
  @RequestMapping({ path: "resume", method: RequestMethod.POST })
  async resumeProjects(@Res({ passthrough: true }) res: Response): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeProjects"])).rows[0]?.value ?? "");
    const element = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = element.value;
    res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
    return { created: true };
  }

  @RequestMapping({ path: "resume/draft", method: RequestMethod.POST })
  async storeResumeProjects(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeProjects", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ResumeProjectsController] })
export class ResumeProjectsModule {}
