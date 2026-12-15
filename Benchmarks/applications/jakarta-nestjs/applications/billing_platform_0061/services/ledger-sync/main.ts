import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { PostLedgerEntry } from "./ledger_post";
import { RenderHeader } from "./render_header";
import { RotateBatch } from "./rotate_batch";
import { RenderBatch } from "./render_batch";
import { EnrichInvoice } from "./enrich_invoice";
import { AuditPolicy } from "./audit_policy";
import { RotateHeader } from "./rotate_header";
import { SummarizeLedger } from "./summarize_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PostLedgerEntry, RenderHeader, RotateBatch, RenderBatch, EnrichInvoice, AuditPolicy, RotateHeader, SummarizeLedger],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
