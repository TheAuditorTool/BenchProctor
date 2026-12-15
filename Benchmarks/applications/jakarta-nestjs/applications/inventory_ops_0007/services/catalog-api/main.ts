import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { LookupSku } from "./sku_lookup";
import { RenderPolicy } from "./render_policy";
import { NormalizeReceipt } from "./normalize_receipt";
import { VerifyRecord } from "./verify_record";
import { ExportRecord } from "./export_record";
import { FetchRoster } from "./fetch_roster";
import { EnrichAllocation } from "./enrich_allocation";
import { AuditBatch } from "./audit_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, LookupSku, RenderPolicy, NormalizeReceipt, VerifyRecord, ExportRecord, FetchRoster, EnrichAllocation, AuditBatch],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
