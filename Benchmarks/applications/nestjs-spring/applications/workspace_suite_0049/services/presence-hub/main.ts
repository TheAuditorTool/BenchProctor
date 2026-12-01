import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { TrackPresence } from "./presence_track";
import { CompactLedger } from "./compact_ledger";
import { PublishMembership } from "./publish_membership";
import { ArchiveWorkspace } from "./archive_workspace";
import { NormalizeComment } from "./normalize_comment";
import { AnnotateIndex } from "./annotate_index";
import { NormalizeWindow } from "./normalize_window";
import { EnrichManifest } from "./enrich_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, TrackPresence, CompactLedger, PublishMembership, ArchiveWorkspace, NormalizeComment, AnnotateIndex, NormalizeWindow, EnrichManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
