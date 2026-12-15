import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { CreateLabel } from "./label_create";
import { SummarizeReport } from "./summarize_report";
import { CompactCarrier } from "./compact_carrier";
import { PublishSchedule } from "./publish_schedule";
import { AuditShipment } from "./audit_shipment";
import { EnrichConfig } from "./enrich_config";
import { FormatSchedule } from "./format_schedule";
import { ExportCarrier } from "./export_carrier";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CreateLabel, SummarizeReport, CompactCarrier, PublishSchedule, AuditShipment, EnrichConfig, FormatSchedule, ExportCarrier],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
