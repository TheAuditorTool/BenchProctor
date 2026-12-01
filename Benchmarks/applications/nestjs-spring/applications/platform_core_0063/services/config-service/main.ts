import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { RolloutConfig } from "./config_rollout";
import { ResolveSummary } from "./resolve_summary";
import { FetchSecret } from "./fetch_secret";
import { ExportSchedule } from "./export_schedule";
import { RotateSchedule } from "./rotate_schedule";
import { FetchReceipt } from "./fetch_receipt";
import { AuditCheckpoint } from "./audit_checkpoint";
import { LoadBatch } from "./load_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RolloutConfig, ResolveSummary, FetchSecret, ExportSchedule, RotateSchedule, FetchReceipt, AuditCheckpoint, LoadBatch],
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
