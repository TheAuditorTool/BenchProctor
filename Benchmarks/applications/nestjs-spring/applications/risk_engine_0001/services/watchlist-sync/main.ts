import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { SyncWatchlist } from "./watchlist_sync";
import { ReconcileSchedule } from "./reconcile_schedule";
import { FetchBundle } from "./fetch_bundle";
import { CollectDecision } from "./collect_decision";
import { ExportSnapshot } from "./export_snapshot";
import { AnnotateReceipt } from "./annotate_receipt";
import { ResolveIndex } from "./resolve_index";
import { LoadWindow } from "./load_window";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SyncWatchlist, ReconcileSchedule, FetchBundle, CollectDecision, ExportSnapshot, AnnotateReceipt, ResolveIndex, LoadWindow],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
