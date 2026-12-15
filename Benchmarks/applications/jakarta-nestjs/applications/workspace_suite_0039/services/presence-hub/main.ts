import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { TrackPresence } from "./presence_track";
import { VerifyMembership } from "./verify_membership";
import { PruneThreshold } from "./prune_threshold";
import { EnrichMembership } from "./enrich_membership";
import { ReconcileSummary } from "./reconcile_summary";
import { CompactComment } from "./compact_comment";
import { ExportProfile } from "./export_profile";
import { NormalizeRoster } from "./normalize_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, TrackPresence, VerifyMembership, PruneThreshold, EnrichMembership, ReconcileSummary, CompactComment, ExportProfile, NormalizeRoster],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
