import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { TriageAlert } from "./alert_triage";
import { ExportSchedule } from "./export_schedule";
import { BuildDigest } from "./build_digest";
import { ArchiveCase } from "./archive_case";
import { FormatHeader } from "./format_header";
import { PublishIndex } from "./publish_index";
import { VerifyProfile } from "./verify_profile";
import { VerifyReceipt } from "./verify_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, TriageAlert, ExportSchedule, BuildDigest, ArchiveCase, FormatHeader, PublishIndex, VerifyProfile, VerifyReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
