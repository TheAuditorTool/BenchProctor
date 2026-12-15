import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { BuildManifest } from "./stream_manifest";
import { AuditManifest } from "./audit_manifest";
import { PruneCheckpoint } from "./prune_checkpoint";
import { ExportBundle } from "./export_bundle";
import { ArchiveReport } from "./archive_report";
import { PublishLedger } from "./publish_ledger";
import { RenderBatch } from "./render_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, BuildManifest, AuditManifest, PruneCheckpoint, ExportBundle, ArchiveReport, PublishLedger, RenderBatch],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
