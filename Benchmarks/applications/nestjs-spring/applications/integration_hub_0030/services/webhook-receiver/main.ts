import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { AcceptWebhook } from "./webhook_accept";
import { RotateReport } from "./rotate_report";
import { BuildLedger } from "./build_ledger";
import { ResolveWindow } from "./resolve_window";
import { FetchRoster } from "./fetch_roster";
import { EnrichMapping } from "./enrich_mapping";
import { RotateWebhook } from "./rotate_webhook";
import { CollectMapping } from "./collect_mapping";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, AcceptWebhook, RotateReport, BuildLedger, ResolveWindow, FetchRoster, EnrichMapping, RotateWebhook, CollectMapping],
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
