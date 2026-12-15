import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { StartRecovery } from "./recovery_start";
import { RenderCheckpoint } from "./render_checkpoint";
import { MergeBundle } from "./merge_bundle";
import { ArchiveSnapshot } from "./archive_snapshot";
import { ArchiveToken } from "./archive_token";
import { EnrichLedger } from "./enrich_ledger";
import { ValidateProfile } from "./validate_profile";
import { SummarizeConsent } from "./summarize_consent";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StartRecovery, RenderCheckpoint, MergeBundle, ArchiveSnapshot, ArchiveToken, EnrichLedger, ValidateProfile, SummarizeConsent],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
