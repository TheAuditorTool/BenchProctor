import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { RouteAlert } from "./alert_route";
import { RenderDigest } from "./render_digest";
import { PublishRoster } from "./publish_roster";
import { AuditConfig } from "./audit_config";
import { EnrichSample } from "./enrich_sample";
import { PublishMetric } from "./publish_metric";
import { MergeRoster } from "./merge_roster";
import { ArchiveDigest } from "./archive_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RouteAlert, RenderDigest, PublishRoster, AuditConfig, EnrichSample, PublishMetric, MergeRoster, ArchiveDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
