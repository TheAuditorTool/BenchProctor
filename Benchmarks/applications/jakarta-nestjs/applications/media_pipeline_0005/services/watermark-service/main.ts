import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { ApplyWatermark } from "./watermark_apply";
import { RotateStream } from "./rotate_stream";
import { ResolveBatch } from "./resolve_batch";
import { BuildAsset } from "./build_asset";
import { ArchiveRendition } from "./archive_rendition";
import { ArchiveBundle } from "./archive_bundle";
import { LoadBatch } from "./load_batch";
import { SummarizeThreshold } from "./summarize_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ApplyWatermark, RotateStream, ResolveBatch, BuildAsset, ArchiveRendition, ArchiveBundle, LoadBatch, SummarizeThreshold],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
