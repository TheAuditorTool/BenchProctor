import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { LookupSku } from "./sku_lookup";
import { ReconcileHeader } from "./reconcile_header";
import { RenderReservation } from "./render_reservation";
import { ReconcileLedger } from "./reconcile_ledger";
import { ValidateWindow } from "./validate_window";
import { AuditReservation } from "./audit_reservation";
import { PublishRecord } from "./publish_record";
import { MergeBundle } from "./merge_bundle";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, LookupSku, ReconcileHeader, RenderReservation, ReconcileLedger, ValidateWindow, AuditReservation, PublishRecord, MergeBundle],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
