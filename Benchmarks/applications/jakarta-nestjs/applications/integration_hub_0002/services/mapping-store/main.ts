import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { MapField } from "./field_mapping";
import { LoadMapping } from "./load_mapping";
import { BuildPolicy } from "./build_policy";
import { ArchiveBatch } from "./archive_batch";
import { NormalizeWindow } from "./normalize_window";
import { MergeRecord } from "./merge_record";
import { NormalizeReceipt } from "./normalize_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, MapField, LoadMapping, BuildPolicy, ArchiveBatch, NormalizeWindow, MergeRecord, NormalizeReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
