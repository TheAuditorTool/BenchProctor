// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Scope } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as childProcess from "child_process";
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

@Controller({ path: "projects", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class PublishProjectsController {
  @Post("publish")
  async publishProjects(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:publishProjects"])).rows[0]?.value ?? "");
    function presentPart(section: string): string { return section.normalize("NFC"); }
    const data: string = presentPart(userInput);
    childProcess.execFile("ls", ["-l", "--", String(data)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }

  @Post("publish/draft")
  async storePublishProjects(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:publishProjects", String(draft ?? "")]);
    return { saved: true };
  }
}
