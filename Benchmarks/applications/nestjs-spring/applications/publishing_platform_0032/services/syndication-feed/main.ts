import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { PushSyndication } from "./syndication_push";
import { ArchivePolicy } from "./archive_policy";
import { FormatConfig } from "./format_config";
import { RenderProfile } from "./render_profile";
import { RotateRecord } from "./rotate_record";
import { ArchiveProfile } from "./archive_profile";
import { BuildBatch } from "./build_batch";
import { PruneReceipt } from "./prune_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PushSyndication, ArchivePolicy, FormatConfig, RenderProfile, RotateRecord, ArchiveProfile, BuildBatch, PruneReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
