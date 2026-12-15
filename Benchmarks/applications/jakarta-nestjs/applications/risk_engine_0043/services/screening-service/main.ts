import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { RunScreening } from "./screening_run";
import { ResolveManifest } from "./resolve_manifest";
import { CompactReceipt } from "./compact_receipt";
import { CompactSummary } from "./compact_summary";
import { PruneRoster } from "./prune_roster";
import { RotateScreening } from "./rotate_screening";
import { FetchRoster } from "./fetch_roster";
import { FormatDecision } from "./format_decision";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RunScreening, ResolveManifest, CompactReceipt, CompactSummary, PruneRoster, RotateScreening, FetchRoster, FormatDecision],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
