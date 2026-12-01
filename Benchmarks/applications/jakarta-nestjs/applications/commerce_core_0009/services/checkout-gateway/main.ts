import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { StartCheckout } from "./checkout_session";
import { ResolveBundle } from "./resolve_bundle";
import { ReconcileLedger } from "./reconcile_ledger";
import { ResolveHeader } from "./resolve_header";
import { RotateIndex } from "./rotate_index";
import { EnrichWindow } from "./enrich_window";
import { ReconcileReport } from "./reconcile_report";
import { ValidateRecord } from "./validate_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StartCheckout, ResolveBundle, ReconcileLedger, ResolveHeader, RotateIndex, EnrichWindow, ReconcileReport, ValidateRecord],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
