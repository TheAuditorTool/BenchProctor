import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { ApplyRedaction } from "./redaction_apply";
import { ValidateRedaction } from "./validate_redaction";
import { VerifyReport } from "./verify_report";
import { FormatBatch } from "./format_batch";
import { ExportSnapshot } from "./export_snapshot";
import { EnrichSchedule } from "./enrich_schedule";
import { PruneProfile } from "./prune_profile";
import { ReconcileLedger } from "./reconcile_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ApplyRedaction, ValidateRedaction, VerifyReport, FormatBatch, ExportSnapshot, EnrichSchedule, PruneProfile, ReconcileLedger],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
