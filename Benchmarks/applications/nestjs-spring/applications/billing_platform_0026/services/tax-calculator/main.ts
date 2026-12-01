import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { ComputeTax } from "./tax_rate";
import { RenderBatch } from "./render_batch";
import { CompactProfile } from "./compact_profile";
import { PruneInvoice } from "./prune_invoice";
import { ExportCheckpoint } from "./export_checkpoint";
import { EnrichSummary } from "./enrich_summary";
import { PublishLedger } from "./publish_ledger";
import { RenderPolicy } from "./render_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ComputeTax, RenderBatch, CompactProfile, PruneInvoice, ExportCheckpoint, EnrichSummary, PublishLedger, RenderPolicy],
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
