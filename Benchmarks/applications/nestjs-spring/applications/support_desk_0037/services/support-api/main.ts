import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { CreateTicket } from "./ticket_create";
import { ExportMacro } from "./export_macro";
import { ExportConfig } from "./export_config";
import { MergeReport } from "./merge_report";
import { FormatProfile } from "./format_profile";
import { ValidateDigest } from "./validate_digest";
import { SummarizeConfig } from "./summarize_config";
import { ReconcileManifest } from "./reconcile_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CreateTicket, ExportMacro, ExportConfig, MergeReport, FormatProfile, ValidateDigest, SummarizeConfig, ReconcileManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
