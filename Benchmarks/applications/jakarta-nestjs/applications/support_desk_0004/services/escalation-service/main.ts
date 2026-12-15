import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { RaiseEscalation } from "./escalation_raise";
import { EnrichMacro } from "./enrich_macro";
import { LoadBatch } from "./load_batch";
import { AnnotateSurvey } from "./annotate_survey";
import { CompactEscalation } from "./compact_escalation";
import { ArchiveReceipt } from "./archive_receipt";
import { VerifySummary } from "./verify_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RaiseEscalation, EnrichMacro, LoadBatch, AnnotateSurvey, CompactEscalation, ArchiveReceipt, VerifySummary],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
