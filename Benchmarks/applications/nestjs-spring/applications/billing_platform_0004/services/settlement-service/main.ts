import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { RunSettlement } from "./settlement_batch";
import { LoadConfig } from "./load_config";
import { PublishProfile } from "./publish_profile";
import { CompactThreshold } from "./compact_threshold";
import { EnrichCheckpoint } from "./enrich_checkpoint";
import { RenderWindow } from "./render_window";
import { ResolveReceipt } from "./resolve_receipt";
import { FetchConfig } from "./fetch_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RunSettlement, LoadConfig, PublishProfile, CompactThreshold, EnrichCheckpoint, RenderWindow, ResolveReceipt, FetchConfig],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
