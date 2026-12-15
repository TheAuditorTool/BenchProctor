import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { RunDeploy } from "./deploy_run";
import { RenderReport } from "./render_report";
import { AuditCheckpoint } from "./audit_checkpoint";
import { ExportIndex } from "./export_index";
import { EnrichApproval } from "./enrich_approval";
import { MergeDigest } from "./merge_digest";
import { AnnotateProfile } from "./annotate_profile";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RunDeploy, RenderReport, AuditCheckpoint, ExportIndex, EnrichApproval, MergeDigest, AnnotateProfile],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
