import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { BridgeQueue } from "./queue_bridge";
import { ValidateIndex } from "./validate_index";
import { FetchSummary } from "./fetch_summary";
import { EnrichBundle } from "./enrich_bundle";
import { CompactManifest } from "./compact_manifest";
import { RenderReport } from "./render_report";
import { ArchiveRoster } from "./archive_roster";
import { LoadDigest } from "./load_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, BridgeQueue, ValidateIndex, FetchSummary, EnrichBundle, CompactManifest, RenderReport, ArchiveRoster, LoadDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
