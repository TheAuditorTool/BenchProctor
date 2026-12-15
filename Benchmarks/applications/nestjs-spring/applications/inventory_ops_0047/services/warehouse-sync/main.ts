import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { SyncWarehouse } from "./warehouse_sync";
import { ExportCheckpoint } from "./export_checkpoint";
import { NormalizePolicy } from "./normalize_policy";
import { ExportSummary } from "./export_summary";
import { ResolveStock } from "./resolve_stock";
import { RenderHeader } from "./render_header";
import { FormatStock } from "./format_stock";
import { BuildBatch } from "./build_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SyncWarehouse, ExportCheckpoint, NormalizePolicy, ExportSummary, ResolveStock, RenderHeader, FormatStock, BuildBatch],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
