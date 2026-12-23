// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import { Logger } from "@nestjs/common";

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
export class ResumeCoursesController {
  @Post()
  async resumeCourses(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:resumeCourses"])).rows[0]?.value ?? "");
    const cell: string[] = [];
    cell.push(String(userInput));
    const data = cell.join("");
    if (!/^[a-zA-Z0-9 _.%,;:\/=\t\r\n\[\]\-]+$/.test(data)) { throw new BadRequestException({error:"invalid"}); }
    Logger.log("user action: " + String(data), "AuditTrail");
    return { created: true };
  }

  @Post("draft")
  async storeResumeCourses(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:resumeCourses", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [ResumeCoursesController] })
export class ResumeCoursesModule {}
