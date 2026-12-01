import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { OpenDispute } from "./dispute_open";
import { RotateConfig } from "./rotate_config";
import { MergeReport } from "./merge_report";
import { RenderSummary } from "./render_summary";
import { AuditConfig } from "./audit_config";
import { PublishDispute } from "./publish_dispute";
import { ResolveWindow } from "./resolve_window";
import { PublishThreshold } from "./publish_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, OpenDispute, RotateConfig, MergeReport, RenderSummary, AuditConfig, PublishDispute, ResolveWindow, PublishThreshold],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
