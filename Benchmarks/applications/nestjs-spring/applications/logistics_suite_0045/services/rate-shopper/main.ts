import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { ShopRate } from "./rate_shop";
import { PublishSummary } from "./publish_summary";
import { RotateBundle } from "./rotate_bundle";
import { SummarizeBundle } from "./summarize_bundle";
import { ArchiveDigest } from "./archive_digest";
import { RenderCarrier } from "./render_carrier";
import { LoadRoster } from "./load_roster";
import { SummarizeReceipt } from "./summarize_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ShopRate, PublishSummary, RotateBundle, SummarizeBundle, ArchiveDigest, RenderCarrier, LoadRoster, SummarizeReceipt],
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
