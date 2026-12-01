import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { SettleCapture } from "./capture_settle";
import { ValidateCheckpoint } from "./validate_checkpoint";
import { NormalizeHeader } from "./normalize_header";
import { FetchCheckpoint } from "./fetch_checkpoint";
import { LoadLedger } from "./load_ledger";
import { ReconcileReceipt } from "./reconcile_receipt";
import { PruneThreshold } from "./prune_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SettleCapture, ValidateCheckpoint, NormalizeHeader, FetchCheckpoint, LoadLedger, ReconcileReceipt, PruneThreshold],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
