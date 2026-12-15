import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { HoldReservation } from "./reservation_hold";
import { ReconcileSnapshot } from "./reconcile_snapshot";
import { ReconcileWindow } from "./reconcile_window";
import { ExportReport } from "./export_report";
import { ResolveSnapshot } from "./resolve_snapshot";
import { LoadHeader } from "./load_header";
import { MergeReport } from "./merge_report";
import { RenderPolicy } from "./render_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, HoldReservation, ReconcileSnapshot, ReconcileWindow, ExportReport, ResolveSnapshot, LoadHeader, MergeReport, RenderPolicy],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
