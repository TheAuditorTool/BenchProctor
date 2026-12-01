import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { PullSupplierFeed } from "./supplier_feed";
import { PublishSupplier } from "./publish_supplier";
import { ReconcileLedger } from "./reconcile_ledger";
import { ValidateWindow } from "./validate_window";
import { AuditReservation } from "./audit_reservation";
import { PublishRecord } from "./publish_record";
import { MergeBundle } from "./merge_bundle";
import { RotateBundle } from "./rotate_bundle";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PullSupplierFeed, PublishSupplier, ReconcileLedger, ValidateWindow, AuditReservation, PublishRecord, MergeBundle, RotateBundle],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
