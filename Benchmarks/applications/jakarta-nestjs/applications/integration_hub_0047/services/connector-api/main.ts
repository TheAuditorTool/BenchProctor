import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { InvokeConnector } from "./connector_invoke";
import { SummarizeBatch } from "./summarize_batch";
import { ValidateManifest } from "./validate_manifest";
import { NormalizeMapping } from "./normalize_mapping";
import { EnrichRoster } from "./enrich_roster";
import { PruneRoster } from "./prune_roster";
import { MergeHeader } from "./merge_header";
import { SummarizeWebhook } from "./summarize_webhook";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, InvokeConnector, SummarizeBatch, ValidateManifest, NormalizeMapping, EnrichRoster, PruneRoster, MergeHeader, SummarizeWebhook],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
