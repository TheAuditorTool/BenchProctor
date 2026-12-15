import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { EnforceQuota } from "./quota_enforce";
import { BuildSchedule } from "./build_schedule";
import { RotateHeader } from "./rotate_header";
import { RenderLedger } from "./render_ledger";
import { ExportSecret } from "./export_secret";
import { EnrichTenant } from "./enrich_tenant";
import { AuditBatch } from "./audit_batch";
import { ReconcileQuota } from "./reconcile_quota";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, EnforceQuota, BuildSchedule, RotateHeader, RenderLedger, ExportSecret, EnrichTenant, AuditBatch, ReconcileQuota],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
