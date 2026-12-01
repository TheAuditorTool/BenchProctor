import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { ShipLog } from "./log_ship";
import { PruneRoster } from "./prune_roster";
import { CollectWindow } from "./collect_window";
import { ReconcileThreshold } from "./reconcile_threshold";
import { AuditCheckpoint } from "./audit_checkpoint";
import { AnnotateManifest } from "./annotate_manifest";
import { ReconcileRecord } from "./reconcile_record";
import { EnrichReceipt } from "./enrich_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ShipLog, PruneRoster, CollectWindow, ReconcileThreshold, AuditCheckpoint, AnnotateManifest, ReconcileRecord, EnrichReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
