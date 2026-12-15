import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { RollDigest } from "./digest_roll";
import { ArchiveSummary } from "./archive_summary";
import { PublishLedger } from "./publish_ledger";
import { CollectWindow } from "./collect_window";
import { CompactPolicy } from "./compact_policy";
import { PruneSnapshot } from "./prune_snapshot";
import { ExportSchedule } from "./export_schedule";
import { SummarizeDelivery } from "./summarize_delivery";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RollDigest, ArchiveSummary, PublishLedger, CollectWindow, CompactPolicy, PruneSnapshot, ExportSchedule, SummarizeDelivery],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
