import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { ShopRate } from "./rate_shop";
import { ExportCheckpoint } from "./export_checkpoint";
import { SummarizePolicy } from "./summarize_policy";
import { ArchiveReport } from "./archive_report";
import { MergeBundle } from "./merge_bundle";
import { MergeReceipt } from "./merge_receipt";
import { VerifyProfile } from "./verify_profile";
import { CompactLabel } from "./compact_label";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ShopRate, ExportCheckpoint, SummarizePolicy, ArchiveReport, MergeBundle, MergeReceipt, VerifyProfile, CompactLabel],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
