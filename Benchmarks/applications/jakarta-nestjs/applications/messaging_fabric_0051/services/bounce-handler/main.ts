import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { RecordBounce } from "./bounce_record";
import { PruneDigest } from "./prune_digest";
import { CompactSummary } from "./compact_summary";
import { NormalizeThreshold } from "./normalize_threshold";
import { RotateDigest } from "./rotate_digest";
import { BuildDelivery } from "./build_delivery";
import { SummarizeBatch } from "./summarize_batch";
import { FetchIndex } from "./fetch_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RecordBounce, PruneDigest, CompactSummary, NormalizeThreshold, RotateDigest, BuildDelivery, SummarizeBatch, FetchIndex],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
