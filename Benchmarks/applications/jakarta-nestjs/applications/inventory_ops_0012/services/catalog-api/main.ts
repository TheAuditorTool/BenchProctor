import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { LookupSku } from "./sku_lookup";
import { ValidateBundle } from "./validate_bundle";
import { FetchManifest } from "./fetch_manifest";
import { EnrichBatch } from "./enrich_batch";
import { CompactSummary } from "./compact_summary";
import { ExportSchedule } from "./export_schedule";
import { PublishSchedule } from "./publish_schedule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, LookupSku, ValidateBundle, FetchManifest, EnrichBatch, CompactSummary, ExportSchedule, PublishSchedule],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
