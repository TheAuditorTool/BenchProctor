import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { ComputeTax } from "./tax_rate";
import { FormatBatch } from "./format_batch";
import { AuditManifest } from "./audit_manifest";
import { FetchSummary } from "./fetch_summary";
import { BuildHeader } from "./build_header";
import { EnrichRoster } from "./enrich_roster";
import { ResolveRecord } from "./resolve_record";
import { AuditDigest } from "./audit_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ComputeTax, FormatBatch, AuditManifest, FetchSummary, BuildHeader, EnrichRoster, ResolveRecord, AuditDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
