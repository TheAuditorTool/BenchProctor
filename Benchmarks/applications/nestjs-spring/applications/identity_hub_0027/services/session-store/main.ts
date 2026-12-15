import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { CreateSession } from "./session_create";
import { FetchRecord } from "./fetch_record";
import { ArchiveThreshold } from "./archive_threshold";
import { ResolveSnapshot } from "./resolve_snapshot";
import { MergeDigest } from "./merge_digest";
import { ResolveSchedule } from "./resolve_schedule";
import { ArchiveSnapshot } from "./archive_snapshot";
import { ValidateConsent } from "./validate_consent";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CreateSession, FetchRecord, ArchiveThreshold, ResolveSnapshot, MergeDigest, ResolveSchedule, ArchiveSnapshot, ValidateConsent],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
