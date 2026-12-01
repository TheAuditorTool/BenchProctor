import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { LookupSku } from "./sku_lookup";
import { PublishRecord } from "./publish_record";
import { LoadProfile } from "./load_profile";
import { ValidateReceipt } from "./validate_receipt";
import { PublishManifest } from "./publish_manifest";
import { EnrichReceipt } from "./enrich_receipt";
import { PruneStock } from "./prune_stock";
import { PruneConfig } from "./prune_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, LookupSku, PublishRecord, LoadProfile, ValidateReceipt, PublishManifest, EnrichReceipt, PruneStock, PruneConfig],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
