import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { RouteAlert } from "./alert_route";
import { MergeLedger } from "./merge_ledger";
import { SummarizeManifest } from "./summarize_manifest";
import { AnnotateReceipt } from "./annotate_receipt";
import { RotateDigest } from "./rotate_digest";
import { AnnotateAlert } from "./annotate_alert";
import { AuditTrace } from "./audit_trace";
import { NormalizeConfig } from "./normalize_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RouteAlert, MergeLedger, SummarizeManifest, AnnotateReceipt, RotateDigest, AnnotateAlert, AuditTrace, NormalizeConfig],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
