import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { RolloutConfig } from "./config_rollout";
import { LoadWindow } from "./load_window";
import { ReconcileManifest } from "./reconcile_manifest";
import { FetchBatch } from "./fetch_batch";
import { FormatReport } from "./format_report";
import { SummarizeThreshold } from "./summarize_threshold";
import { RenderSchedule } from "./render_schedule";
import { MergeManifest } from "./merge_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RolloutConfig, LoadWindow, ReconcileManifest, FetchBatch, FormatReport, SummarizeThreshold, RenderSchedule, MergeManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
