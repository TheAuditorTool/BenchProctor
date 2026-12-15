import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { QueueFulfillment } from "./fulfillment_queue";
import { FetchSnapshot } from "./fetch_snapshot";
import { ExportFulfillment } from "./export_fulfillment";
import { SummarizePromotion } from "./summarize_promotion";
import { FormatManifest } from "./format_manifest";
import { VerifyIndex } from "./verify_index";
import { LoadHeader } from "./load_header";
import { NormalizeWindow } from "./normalize_window";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, QueueFulfillment, FetchSnapshot, ExportFulfillment, SummarizePromotion, FormatManifest, VerifyIndex, LoadHeader, NormalizeWindow],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
