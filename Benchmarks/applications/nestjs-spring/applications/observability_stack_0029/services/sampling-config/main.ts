import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { ConfigureSample } from "./sample_config";
import { AuditMetric } from "./audit_metric";
import { FetchDigest } from "./fetch_digest";
import { SummarizeManifest } from "./summarize_manifest";
import { AnnotateReceipt } from "./annotate_receipt";
import { RotateDigest } from "./rotate_digest";
import { AnnotateAlert } from "./annotate_alert";
import { AuditTrace } from "./audit_trace";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ConfigureSample, AuditMetric, FetchDigest, SummarizeManifest, AnnotateReceipt, RotateDigest, AnnotateAlert, AuditTrace],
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
