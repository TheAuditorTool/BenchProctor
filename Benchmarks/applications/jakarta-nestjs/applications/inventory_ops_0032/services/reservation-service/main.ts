import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { HoldReservation } from "./reservation_hold";
import { RotatePolicy } from "./rotate_policy";
import { EnrichHeader } from "./enrich_header";
import { ArchiveLedger } from "./archive_ledger";
import { CollectSupplier } from "./collect_supplier";
import { ReconcileReceipt } from "./reconcile_receipt";
import { MergeReport } from "./merge_report";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, HoldReservation, RotatePolicy, EnrichHeader, ArchiveLedger, CollectSupplier, ReconcileReceipt, MergeReport],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
