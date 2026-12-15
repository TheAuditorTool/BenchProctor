import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { LookupSku } from "./sku_lookup";
import { RotateWindow } from "./rotate_window";
import { AuditHeader } from "./audit_header";
import { BuildBatch } from "./build_batch";
import { LoadIndex } from "./load_index";
import { PublishReservation } from "./publish_reservation";
import { AuditPolicy } from "./audit_policy";
import { FetchCheckpoint } from "./fetch_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, LookupSku, RotateWindow, AuditHeader, BuildBatch, LoadIndex, PublishReservation, AuditPolicy, FetchCheckpoint],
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
