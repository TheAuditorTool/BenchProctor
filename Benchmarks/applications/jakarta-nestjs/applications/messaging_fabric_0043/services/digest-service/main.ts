import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { RollDigest } from "./digest_roll";
import { ResolveMessage } from "./resolve_message";
import { FormatChannel } from "./format_channel";
import { ResolveRecord } from "./resolve_record";
import { CompactProfile } from "./compact_profile";
import { EnrichManifest } from "./enrich_manifest";
import { ReconcileLedger } from "./reconcile_ledger";
import { AuditDigest } from "./audit_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RollDigest, ResolveMessage, FormatChannel, ResolveRecord, CompactProfile, EnrichManifest, ReconcileLedger, AuditDigest],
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
