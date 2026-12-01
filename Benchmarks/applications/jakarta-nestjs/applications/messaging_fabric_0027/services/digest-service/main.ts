import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { RollDigest } from "./digest_roll";
import { VerifyLedger } from "./verify_ledger";
import { FetchPolicy } from "./fetch_policy";
import { ValidateDelivery } from "./validate_delivery";
import { LoadManifest } from "./load_manifest";
import { BuildPolicy } from "./build_policy";
import { PrunePolicy } from "./prune_policy";
import { ValidateSummary } from "./validate_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RollDigest, VerifyLedger, FetchPolicy, ValidateDelivery, LoadManifest, BuildPolicy, PrunePolicy, ValidateSummary],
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
