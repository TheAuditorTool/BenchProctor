// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Post } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class UpdateEnrollmentsController {
  @Post()
  async updateEnrollments(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateEnrollments"])).rows[0]?.value ?? "");
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const requested = parseInt(data, 10);
    const part = (requested + 1) | 0;
    const buf = Buffer.alloc(part);
    return { allocated: buf.length };
  }

  @Post("draft")
  async storeUpdateEnrollments(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateEnrollments", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [UpdateEnrollmentsController] })
export class UpdateEnrollmentsModule {}
