import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { SubmitInvoice } from "./invoice_intake";
import { CollectRecord } from "./collect_record";
import { ResolveSchedule } from "./resolve_schedule";
import { BuildWindow } from "./build_window";
import { FetchDunning } from "./fetch_dunning";
import { ExportLedger } from "./export_ledger";
import { SummarizeDigest } from "./summarize_digest";
import { FetchDigest } from "./fetch_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SubmitInvoice, CollectRecord, ResolveSchedule, BuildWindow, FetchDunning, ExportLedger, SummarizeDigest, FetchDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
