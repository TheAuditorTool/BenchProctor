import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { RolloutConfig } from "./config_rollout";
import { AuditReceipt } from "./audit_receipt";
import { ReconcileRoster } from "./reconcile_roster";
import { RotateWindow } from "./rotate_window";
import { NormalizeLedger } from "./normalize_ledger";
import { ResolveRoster } from "./resolve_roster";
import { PruneManifest } from "./prune_manifest";
import { RenderQuota } from "./render_quota";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RolloutConfig, AuditReceipt, ReconcileRoster, RotateWindow, NormalizeLedger, ResolveRoster, PruneManifest, RenderQuota],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
