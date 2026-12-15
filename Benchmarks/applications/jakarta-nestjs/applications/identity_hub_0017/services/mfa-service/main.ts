import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { VerifyMfa } from "./mfa_verify";
import { EnrichCheckpoint } from "./enrich_checkpoint";
import { ArchiveWindow } from "./archive_window";
import { AuditConfig } from "./audit_config";
import { EnrichPolicy } from "./enrich_policy";
import { FormatProfile } from "./format_profile";
import { FormatReport } from "./format_report";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, VerifyMfa, EnrichCheckpoint, ArchiveWindow, AuditConfig, EnrichPolicy, FormatProfile, FormatReport],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
