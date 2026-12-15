import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { RegisterPartner } from "./partner_register";
import { ResolveWindow } from "./resolve_window";
import { EnrichSnapshot } from "./enrich_snapshot";
import { SummarizeSchedule } from "./summarize_schedule";
import { SummarizeManifest } from "./summarize_manifest";
import { MergeDigest } from "./merge_digest";
import { FormatWebhook } from "./format_webhook";
import { EnrichPartner } from "./enrich_partner";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RegisterPartner, ResolveWindow, EnrichSnapshot, SummarizeSchedule, SummarizeManifest, MergeDigest, FormatWebhook, EnrichPartner],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
