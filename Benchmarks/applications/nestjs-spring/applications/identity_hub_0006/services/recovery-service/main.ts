import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { StartRecovery } from "./recovery_start";
import { RenderConsent } from "./render_consent";
import { MergeConfig } from "./merge_config";
import { FormatWindow } from "./format_window";
import { RenderHeader } from "./render_header";
import { AuditProfile } from "./audit_profile";
import { PublishReceipt } from "./publish_receipt";
import { PrunePolicy } from "./prune_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StartRecovery, RenderConsent, MergeConfig, FormatWindow, RenderHeader, AuditProfile, PublishReceipt, PrunePolicy],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
