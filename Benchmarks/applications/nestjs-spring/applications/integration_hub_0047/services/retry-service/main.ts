import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { QueueRetry } from "./retry_queue";
import { ResolveProfile } from "./resolve_profile";
import { ArchiveSchedule } from "./archive_schedule";
import { ReconcileConnector } from "./reconcile_connector";
import { BuildConnector } from "./build_connector";
import { CompactSchedule } from "./compact_schedule";
import { ValidatePartner } from "./validate_partner";
import { VerifySummary } from "./verify_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, QueueRetry, ResolveProfile, ArchiveSchedule, ReconcileConnector, BuildConnector, CompactSchedule, ValidatePartner, VerifySummary],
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
