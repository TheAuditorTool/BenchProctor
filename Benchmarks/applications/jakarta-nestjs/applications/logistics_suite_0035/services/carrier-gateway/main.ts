import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { DispatchCarrier } from "./carrier_dispatch";
import { LoadBatch } from "./load_batch";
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
  controllers: [HealthController, DispatchCarrier, LoadBatch, PruneBundle, AuditShipment, ExportDigest, ExportWindow, RotateWaybill],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
