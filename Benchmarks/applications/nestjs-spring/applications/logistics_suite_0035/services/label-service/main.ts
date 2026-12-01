import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { CreateLabel } from "./label_create";
import { ArchiveManifest } from "./archive_manifest";
import { AnnotateWaybill } from "./annotate_waybill";
import { PruneBundle } from "./prune_bundle";
import { AuditShipment } from "./audit_shipment";
import { ExportDigest } from "./export_digest";
import { ExportWindow } from "./export_window";
import { RotateWaybill } from "./rotate_waybill";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CreateLabel, ArchiveManifest, AnnotateWaybill, PruneBundle, AuditShipment, ExportDigest, ExportWindow, RotateWaybill],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
