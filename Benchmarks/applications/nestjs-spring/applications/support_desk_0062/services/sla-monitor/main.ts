import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { CheckSla } from "./sla_check";
import { ResolveEscalation } from "./resolve_escalation";
import { AuditReceipt } from "./audit_receipt";
import { LoadReceipt } from "./load_receipt";
import { BuildManifest } from "./build_manifest";
import { NormalizeMacro } from "./normalize_macro";
import { ExportBundle } from "./export_bundle";
import { MergeBundle } from "./merge_bundle";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CheckSla, ResolveEscalation, AuditReceipt, LoadReceipt, BuildManifest, NormalizeMacro, ExportBundle, MergeBundle],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
