import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { FillTemplate } from "./template_fill";
import { EnrichRedaction } from "./enrich_redaction";
import { FetchSnapshot } from "./fetch_snapshot";
import { SummarizeRoster } from "./summarize_roster";
import { BuildManifest } from "./build_manifest";
import { ReconcileConversion } from "./reconcile_conversion";
import { AnnotateRedaction } from "./annotate_redaction";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, FillTemplate, EnrichRedaction, FetchSnapshot, SummarizeRoster, BuildManifest, ReconcileConversion, AnnotateRedaction],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
