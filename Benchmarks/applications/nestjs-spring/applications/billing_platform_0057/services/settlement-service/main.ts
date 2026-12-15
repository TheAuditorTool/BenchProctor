import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { RunSettlement } from "./settlement_batch";
import { FormatWindow } from "./format_window";
import { PruneWindow } from "./prune_window";
import { FetchBundle } from "./fetch_bundle";
import { ExportCharge } from "./export_charge";
import { ArchiveDigest } from "./archive_digest";
import { SummarizeCheckpoint } from "./summarize_checkpoint";
import { PruneManifest } from "./prune_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RunSettlement, FormatWindow, PruneWindow, FetchBundle, ExportCharge, ArchiveDigest, SummarizeCheckpoint, PruneManifest],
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
