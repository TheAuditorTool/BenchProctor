import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { SendDunningNotice } from "./dunning_notice";
import { VerifyProfile } from "./verify_profile";
import { FormatWindow } from "./format_window";
import { AuditSchedule } from "./audit_schedule";
import { AuditSnapshot } from "./audit_snapshot";
import { CollectBatch } from "./collect_batch";
import { RotateManifest } from "./rotate_manifest";
import { SummarizeHeader } from "./summarize_header";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SendDunningNotice, VerifyProfile, FormatWindow, AuditSchedule, AuditSnapshot, CollectBatch, RotateManifest, SummarizeHeader],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
