import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { PublishArtifact } from "./artifact_publish";
import { CompactManifest } from "./compact_manifest";
import { RotatePolicy } from "./rotate_policy";
import { RotateCanary } from "./rotate_canary";
import { FetchThreshold } from "./fetch_threshold";
import { ExportWindow } from "./export_window";
import { MergeLedger } from "./merge_ledger";
import { LoadHeader } from "./load_header";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PublishArtifact, CompactManifest, RotatePolicy, RotateCanary, FetchThreshold, ExportWindow, MergeLedger, LoadHeader],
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
