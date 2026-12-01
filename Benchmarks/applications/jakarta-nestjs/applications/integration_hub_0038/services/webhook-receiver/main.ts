import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { AcceptWebhook } from "./webhook_accept";
import { NormalizeWebhook } from "./normalize_webhook";
import { AuditRoster } from "./audit_roster";
import { ReconcileProfile } from "./reconcile_profile";
import { FormatManifest } from "./format_manifest";
import { SummarizeHeader } from "./summarize_header";
import { SummarizePolicy } from "./summarize_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, AcceptWebhook, NormalizeWebhook, AuditRoster, ReconcileProfile, FormatManifest, SummarizeHeader, SummarizePolicy],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
