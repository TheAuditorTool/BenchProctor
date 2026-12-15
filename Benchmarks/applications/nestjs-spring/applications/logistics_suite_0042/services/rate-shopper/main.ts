import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { ShopRate } from "./rate_shop";
import { PruneDigest } from "./prune_digest";
import { CollectLedger } from "./collect_ledger";
import { AuditWaybill } from "./audit_waybill";
import { ExportManifest } from "./export_manifest";
import { ExportRecord } from "./export_record";
import { PruneProfile } from "./prune_profile";
import { ArchiveIndex } from "./archive_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ShopRate, PruneDigest, CollectLedger, AuditWaybill, ExportManifest, ExportRecord, PruneProfile, ArchiveIndex],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
