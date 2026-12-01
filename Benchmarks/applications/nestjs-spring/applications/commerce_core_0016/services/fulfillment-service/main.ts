import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { QueueFulfillment } from "./fulfillment_queue";
import { NormalizeRecord } from "./normalize_record";
import { CollectCart } from "./collect_cart";
import { ResolveSnapshot } from "./resolve_snapshot";
import { ReconcileReceipt } from "./reconcile_receipt";
import { ArchiveRecord } from "./archive_record";
import { FetchBundle } from "./fetch_bundle";
import { VerifyIndex } from "./verify_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, QueueFulfillment, NormalizeRecord, CollectCart, ResolveSnapshot, ReconcileReceipt, ArchiveRecord, FetchBundle, VerifyIndex],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
