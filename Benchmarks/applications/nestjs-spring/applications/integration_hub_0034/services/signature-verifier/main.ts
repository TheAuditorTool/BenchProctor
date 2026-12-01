import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { VerifySignature } from "./signature_verify";
import { LoadBatch } from "./load_batch";
import { ExportReceipt } from "./export_receipt";
import { EnrichWebhook } from "./enrich_webhook";
import { CollectSchedule } from "./collect_schedule";
import { SummarizePartner } from "./summarize_partner";
import { AuditCheckpoint } from "./audit_checkpoint";
import { BuildProfile } from "./build_profile";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, VerifySignature, LoadBatch, ExportReceipt, EnrichWebhook, CollectSchedule, SummarizePartner, AuditCheckpoint, BuildProfile],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
