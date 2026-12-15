import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { DispatchCarrier } from "./carrier_dispatch";
import { ResolveRecord } from "./resolve_record";
import { RenderIndex } from "./render_index";
import { RotateSchedule } from "./rotate_schedule";
import { ReconcileBundle } from "./reconcile_bundle";
import { FormatDigest } from "./format_digest";
import { CollectHeader } from "./collect_header";
import { SummarizeBundle } from "./summarize_bundle";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, DispatchCarrier, ResolveRecord, RenderIndex, RotateSchedule, ReconcileBundle, FormatDigest, CollectHeader, SummarizeBundle],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
