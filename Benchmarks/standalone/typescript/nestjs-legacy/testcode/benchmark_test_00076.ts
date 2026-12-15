// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Header, Module, Post } from "@nestjs/common";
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
export class FinalizeInvoicesController {
  @Post()
  @Header("Content-Type", "text/html")
  async finalizeInvoices(): Promise<unknown> {
    const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:finalizeInvoices"])).rows[0]?.value ?? "");
    const transform = (v: string): string => v.trim();
    const data: string = transform(userInput);
    return "<div>" + data + "</div>";
  }

  @Post("draft")
  async storeFinalizeInvoices(@Body("draft") draft: string): Promise<unknown> {
    await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:finalizeInvoices", String(draft ?? "")]);
    return { saved: true };
  }
}

@Module({ controllers: [FinalizeInvoicesController] })
export class FinalizeInvoicesModule {}
