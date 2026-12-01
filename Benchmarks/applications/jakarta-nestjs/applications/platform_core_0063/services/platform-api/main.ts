import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { ProvisionTenant } from "./tenant_provision";
import { FormatConfig } from "./format_config";
import { FetchSnapshot } from "./fetch_snapshot";
import { FormatWindow } from "./format_window";
import { SummarizeIndex } from "./summarize_index";
import { NormalizeCheckpoint } from "./normalize_checkpoint";
import { ReconcileSnapshot } from "./reconcile_snapshot";
import { ValidateDigest } from "./validate_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ProvisionTenant, FormatConfig, FetchSnapshot, FormatWindow, SummarizeIndex, NormalizeCheckpoint, ReconcileSnapshot, ValidateDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
