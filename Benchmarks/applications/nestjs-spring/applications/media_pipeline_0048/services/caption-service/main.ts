import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { ExtractCaption } from "./caption_extract";
import { FetchAsset } from "./fetch_asset";
import { ResolveCheckpoint } from "./resolve_checkpoint";
import { PublishSchedule } from "./publish_schedule";
import { LoadReport } from "./load_report";
import { AnnotateBatch } from "./annotate_batch";
import { AuditLedger } from "./audit_ledger";
import { CompactProfile } from "./compact_profile";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ExtractCaption, FetchAsset, ResolveCheckpoint, PublishSchedule, LoadReport, AnnotateBatch, AuditLedger, CompactProfile],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
