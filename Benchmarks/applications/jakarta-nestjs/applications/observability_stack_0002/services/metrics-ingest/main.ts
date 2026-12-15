import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { IngestMetric } from "./metric_ingest";
import { FetchPolicy } from "./fetch_policy";
import { ValidateThreshold } from "./validate_threshold";
import { FormatReceipt } from "./format_receipt";
import { EnrichConfig } from "./enrich_config";
import { ArchiveIndex } from "./archive_index";
import { NormalizeDigest } from "./normalize_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, IngestMetric, FetchPolicy, ValidateThreshold, FormatReceipt, EnrichConfig, ArchiveIndex, NormalizeDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
