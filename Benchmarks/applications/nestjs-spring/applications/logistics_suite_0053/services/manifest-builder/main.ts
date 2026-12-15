import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { BuildManifest } from "./manifest_build";
import { ResolveRoster } from "./resolve_roster";
import { AnnotateDigest } from "./annotate_digest";
import { CompactReport } from "./compact_report";
import { VerifyBundle } from "./verify_bundle";
import { ArchiveWindow } from "./archive_window";
import { NormalizeShipment } from "./normalize_shipment";
import { FormatIndex } from "./format_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, BuildManifest, ResolveRoster, AnnotateDigest, CompactReport, VerifyBundle, ArchiveWindow, NormalizeShipment, FormatIndex],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
