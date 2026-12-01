import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { EnforceQuota } from "./quota_enforce";
import { NormalizeRoster } from "./normalize_roster";
import { CompactProfile } from "./compact_profile";
import { CompactTenant } from "./compact_tenant";
import { ArchiveThreshold } from "./archive_threshold";
import { PruneReceipt } from "./prune_receipt";
import { RotateQuota } from "./rotate_quota";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, EnforceQuota, NormalizeRoster, CompactProfile, CompactTenant, ArchiveThreshold, PruneReceipt, RotateQuota],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
