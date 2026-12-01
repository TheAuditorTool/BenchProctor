import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { StartCheckout } from "./checkout_session";
import { ReconcileBundle } from "./reconcile_bundle";
import { BuildLedger } from "./build_ledger";
import { ExportCart } from "./export_cart";
import { ResolveThreshold } from "./resolve_threshold";
import { SummarizePromotion } from "./summarize_promotion";
import { LoadIndex } from "./load_index";
import { RotateDigest } from "./rotate_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StartCheckout, ReconcileBundle, BuildLedger, ExportCart, ResolveThreshold, SummarizePromotion, LoadIndex, RotateDigest],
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
