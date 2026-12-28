// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, BadRequestException } from "@nestjs/common";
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

@Controller("prescriptions")
@UseFilters(FailureFilter)
export class CreatePrescriptionsController {
  @Post("create")
  async createPrescriptions(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:createPrescriptions"])).rows[0]?.value ?? "");
    const section = String(userInput);
    if (!section.startsWith("/") || section.startsWith("//") || section.includes("\\") || /[\x00-\x20]/.test(section)) { throw new BadRequestException({error:"invalid redirect"}); }
    return '<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(section)) + '">';
  }

  @Post("create/draft")
  async storeCreatePrescriptions(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:createPrescriptions", String(draft ?? "")]);
    return { saved: true };
  }
}
