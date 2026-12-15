import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { SaveRevision } from "./revision_save";
import { AuditSnapshot } from "./audit_snapshot";
import { FetchSchedule } from "./fetch_schedule";
import { RenderManifest } from "./render_manifest";
import { VerifySnapshot } from "./verify_snapshot";
import { ValidateConfig } from "./validate_config";
import { CollectManifest } from "./collect_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SaveRevision, AuditSnapshot, FetchSchedule, RenderManifest, VerifySnapshot, ValidateConfig, CollectManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
