import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { LookupOrder } from "./order_lookup";
import { LoadReceipt } from "./load_receipt";
import { VerifyBundle } from "./verify_bundle";
import { FormatFulfillment } from "./format_fulfillment";
import { MergeCart } from "./merge_cart";
import { ValidateManifest } from "./validate_manifest";
import { BuildManifest } from "./build_manifest";
import { CollectConfig } from "./collect_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, LookupOrder, LoadReceipt, VerifyBundle, FormatFulfillment, MergeCart, ValidateManifest, BuildManifest, CollectConfig],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
