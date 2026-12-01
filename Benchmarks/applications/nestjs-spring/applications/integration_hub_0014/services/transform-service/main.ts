import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { TransformPayload } from "./payload_transform";
import { SummarizeThreshold } from "./summarize_threshold";
import { ValidateWebhook } from "./validate_webhook";
import { BuildWindow } from "./build_window";
import { PrunePartner } from "./prune_partner";
import { PruneSchedule } from "./prune_schedule";
import { FormatProfile } from "./format_profile";
import { FetchWebhook } from "./fetch_webhook";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, TransformPayload, SummarizeThreshold, ValidateWebhook, BuildWindow, PrunePartner, PruneSchedule, FormatProfile, FetchWebhook],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
