import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { PublishMessage } from "./message_publish";
import { RenderProfile } from "./render_profile";
import { PruneSchedule } from "./prune_schedule";
import { EnrichCheckpoint } from "./enrich_checkpoint";
import { AuditProfile } from "./audit_profile";
import { ValidateSchedule } from "./validate_schedule";
import { ExportSummary } from "./export_summary";
import { AuditPolicy } from "./audit_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PublishMessage, RenderProfile, PruneSchedule, EnrichCheckpoint, AuditProfile, ValidateSchedule, ExportSummary, AuditPolicy],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
