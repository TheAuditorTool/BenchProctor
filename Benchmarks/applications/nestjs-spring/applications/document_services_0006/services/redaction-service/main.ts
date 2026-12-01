import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { ApplyRedaction } from "./redaction_apply";
import { RenderManifest } from "./render_manifest";
import { ArchiveAttachment } from "./archive_attachment";
import { FormatReport } from "./format_report";
import { EnrichPolicy } from "./enrich_policy";
import { NormalizeRoster } from "./normalize_roster";
import { ReconcileRedaction } from "./reconcile_redaction";
import { AnnotateSchedule } from "./annotate_schedule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ApplyRedaction, RenderManifest, ArchiveAttachment, FormatReport, EnrichPolicy, NormalizeRoster, ReconcileRedaction, AnnotateSchedule],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
