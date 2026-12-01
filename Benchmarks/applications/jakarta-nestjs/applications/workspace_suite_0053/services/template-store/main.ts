import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { ApplyTemplate } from "./template_apply";
import { ArchiveSnapshot } from "./archive_snapshot";
import { LoadThreshold } from "./load_threshold";
import { ReconcileBundle } from "./reconcile_bundle";
import { BuildReport } from "./build_report";
import { SummarizeHeader } from "./summarize_header";
import { CompactThreshold } from "./compact_threshold";
import { FetchSchedule } from "./fetch_schedule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ApplyTemplate, ArchiveSnapshot, LoadThreshold, ReconcileBundle, BuildReport, SummarizeHeader, CompactThreshold, FetchSchedule],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
