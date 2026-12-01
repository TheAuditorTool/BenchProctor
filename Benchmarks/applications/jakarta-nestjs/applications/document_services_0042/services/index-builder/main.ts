import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { IndexDocument } from "./search_index";
import { PruneDigest } from "./prune_digest";
import { AuditRoster } from "./audit_roster";
import { ReconcileManifest } from "./reconcile_manifest";
import { FormatConfig } from "./format_config";
import { FetchLedger } from "./fetch_ledger";
import { FormatReport } from "./format_report";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, IndexDocument, PruneDigest, AuditRoster, ReconcileManifest, FormatConfig, FetchLedger, FormatReport],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
