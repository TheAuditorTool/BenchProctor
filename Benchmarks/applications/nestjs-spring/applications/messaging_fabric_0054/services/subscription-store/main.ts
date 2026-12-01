import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { ManageSubscription } from "./subscription_manage";
import { ResolveMessage } from "./resolve_message";
import { RotateRecord } from "./rotate_record";
import { EnrichSchedule } from "./enrich_schedule";
import { EnrichDigest } from "./enrich_digest";
import { ValidateManifest } from "./validate_manifest";
import { ExportReport } from "./export_report";
import { PublishRecord } from "./publish_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ManageSubscription, ResolveMessage, RotateRecord, EnrichSchedule, EnrichDigest, ValidateManifest, ExportReport, PublishRecord],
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
