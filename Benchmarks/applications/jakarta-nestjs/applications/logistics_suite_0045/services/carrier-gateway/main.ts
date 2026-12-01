import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { DispatchCarrier } from "./carrier_dispatch";
import { AnnotateConfig } from "./annotate_config";
import { SummarizeBundle } from "./summarize_bundle";
import { ArchiveDigest } from "./archive_digest";
import { RenderCarrier } from "./render_carrier";
import { LoadRoster } from "./load_roster";
import { SummarizeReceipt } from "./summarize_receipt";
import { PruneConfig } from "./prune_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, DispatchCarrier, AnnotateConfig, SummarizeBundle, ArchiveDigest, RenderCarrier, LoadRoster, SummarizeReceipt, PruneConfig],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
