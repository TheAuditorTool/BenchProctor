import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { RegisterService } from "./service_register";
import { EnrichConfig } from "./enrich_config";
import { AuditSchedule } from "./audit_schedule";
import { ArchiveFlag } from "./archive_flag";
import { VerifyProfile } from "./verify_profile";
import { ValidateBatch } from "./validate_batch";
import { ResolveSnapshot } from "./resolve_snapshot";
import { PruneHeader } from "./prune_header";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RegisterService, EnrichConfig, AuditSchedule, ArchiveFlag, VerifyProfile, ValidateBatch, ResolveSnapshot, PruneHeader],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
