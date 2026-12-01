import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { AppendAudit } from "./audit_append";
import { LoadLedger } from "./load_ledger";
import { EnrichLedger } from "./enrich_ledger";
import { CompactReport } from "./compact_report";
import { LoadPolicy } from "./load_policy";
import { LoadThreshold } from "./load_threshold";
import { EnrichSnapshot } from "./enrich_snapshot";
import { FormatThreshold } from "./format_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, AppendAudit, LoadLedger, EnrichLedger, CompactReport, LoadPolicy, LoadThreshold, EnrichSnapshot, FormatThreshold],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
