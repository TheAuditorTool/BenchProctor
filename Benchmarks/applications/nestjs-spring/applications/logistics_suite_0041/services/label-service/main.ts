import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { CreateLabel } from "./label_create";
import { BuildThreshold } from "./build_threshold";
import { PruneRoster } from "./prune_roster";
import { FetchSummary } from "./fetch_summary";
import { RotateLabel } from "./rotate_label";
import { ReconcileBatch } from "./reconcile_batch";
import { ValidateSchedule } from "./validate_schedule";
import { BuildShipment } from "./build_shipment";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CreateLabel, BuildThreshold, PruneRoster, FetchSummary, RotateLabel, ReconcileBatch, ValidateSchedule, BuildShipment],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
