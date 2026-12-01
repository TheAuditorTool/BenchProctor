import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { RegisterEnvironment } from "./environment_register";
import { CollectThreshold } from "./collect_threshold";
import { LoadArtifact } from "./load_artifact";
import { AnnotateCanary } from "./annotate_canary";
import { AuditCheckpoint } from "./audit_checkpoint";
import { AuditSchedule } from "./audit_schedule";
import { PublishReceipt } from "./publish_receipt";
import { FetchRecord } from "./fetch_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RegisterEnvironment, CollectThreshold, LoadArtifact, AnnotateCanary, AuditCheckpoint, AuditSchedule, PublishReceipt, FetchRecord],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
