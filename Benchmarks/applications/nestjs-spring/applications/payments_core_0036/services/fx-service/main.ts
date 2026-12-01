import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { ConvertFx } from "./fx_convert";
import { FormatConfig } from "./format_config";
import { ReconcilePayout } from "./reconcile_payout";
import { FormatPolicy } from "./format_policy";
import { EnrichThreshold } from "./enrich_threshold";
import { ReconcileManifest } from "./reconcile_manifest";
import { ReconcileWindow } from "./reconcile_window";
import { SummarizeThreshold } from "./summarize_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ConvertFx, FormatConfig, ReconcilePayout, FormatPolicy, EnrichThreshold, ReconcileManifest, ReconcileWindow, SummarizeThreshold],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
