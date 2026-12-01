import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { ProvisionChannel } from "./channel_provision";
import { CompactReceipt } from "./compact_receipt";
import { FetchCheckpoint } from "./fetch_checkpoint";
import { NormalizeReceipt } from "./normalize_receipt";
import { ArchiveBundle } from "./archive_bundle";
import { SummarizeBatch } from "./summarize_batch";
import { BuildBundle } from "./build_bundle";
import { EnrichDelivery } from "./enrich_delivery";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ProvisionChannel, CompactReceipt, FetchCheckpoint, NormalizeReceipt, ArchiveBundle, SummarizeBatch, BuildBundle, EnrichDelivery],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
