import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { BridgeQueue } from "./queue_bridge";
import { ExportPartner } from "./export_partner";
import { ExportReceipt } from "./export_receipt";
import { ResolveThreshold } from "./resolve_threshold";
import { CollectLedger } from "./collect_ledger";
import { FetchPartner } from "./fetch_partner";
import { FormatCheckpoint } from "./format_checkpoint";
import { EnrichManifest } from "./enrich_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, BridgeQueue, ExportPartner, ExportReceipt, ResolveThreshold, CollectLedger, FetchPartner, FormatCheckpoint, EnrichManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
