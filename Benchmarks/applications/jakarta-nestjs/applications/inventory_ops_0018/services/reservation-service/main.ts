import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { HoldReservation } from "./reservation_hold";
import { EnrichHeader } from "./enrich_header";
import { CollectSupplier } from "./collect_supplier";
import { FetchStock } from "./fetch_stock";
import { CollectRoster } from "./collect_roster";
import { FormatDigest } from "./format_digest";
import { ArchiveManifest } from "./archive_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, HoldReservation, EnrichHeader, CollectSupplier, FetchStock, CollectRoster, FormatDigest, ArchiveManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
