import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { MapField } from "./field_mapping";
import { PruneSnapshot } from "./prune_snapshot";
import { AuditIndex } from "./audit_index";
import { VerifySchedule } from "./verify_schedule";
import { CollectMapping } from "./collect_mapping";
import { LoadLedger } from "./load_ledger";
import { ValidateThreshold } from "./validate_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, MapField, PruneSnapshot, AuditIndex, VerifySchedule, CollectMapping, LoadLedger, ValidateThreshold],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
