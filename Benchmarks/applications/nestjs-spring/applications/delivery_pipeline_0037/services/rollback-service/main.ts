import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { TriggerRollback } from "./rollback_trigger";
import { LoadWindow } from "./load_window";
import { PublishHeader } from "./publish_header";
import { VerifyHeader } from "./verify_header";
import { MergeDigest } from "./merge_digest";
import { ValidateThreshold } from "./validate_threshold";
import { ArchiveBundle } from "./archive_bundle";
import { CompactIndex } from "./compact_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, TriggerRollback, LoadWindow, PublishHeader, VerifyHeader, MergeDigest, ValidateThreshold, ArchiveBundle, CompactIndex],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
