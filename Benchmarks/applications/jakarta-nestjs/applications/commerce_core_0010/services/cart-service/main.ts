import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { UpdateCart } from "./cart_update";
import { CompactBundle } from "./compact_bundle";
import { EnrichCart } from "./enrich_cart";
import { VerifyCheckpoint } from "./verify_checkpoint";
import { AnnotateRecord } from "./annotate_record";
import { ArchiveConfig } from "./archive_config";
import { CollectPromotion } from "./collect_promotion";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, UpdateCart, CompactBundle, EnrichCart, VerifyCheckpoint, AnnotateRecord, ArchiveConfig, CollectPromotion],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
