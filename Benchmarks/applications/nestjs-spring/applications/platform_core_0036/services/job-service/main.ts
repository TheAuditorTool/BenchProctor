import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { ScheduleJob } from "./job_schedule";
import { ValidateBatch } from "./validate_batch";
import { ExportManifest } from "./export_manifest";
import { AuditSnapshot } from "./audit_snapshot";
import { RenderHeader } from "./render_header";
import { EnrichTenant } from "./enrich_tenant";
import { FetchCheckpoint } from "./fetch_checkpoint";
import { PublishProfile } from "./publish_profile";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ScheduleJob, ValidateBatch, ExportManifest, AuditSnapshot, RenderHeader, EnrichTenant, FetchCheckpoint, PublishProfile],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
