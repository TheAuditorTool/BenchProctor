import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { DeclareCustoms } from "./customs_declare";
import { RotateConfig } from "./rotate_config";
import { BuildIndex } from "./build_index";
import { LoadCheckpoint } from "./load_checkpoint";
import { CollectRoster } from "./collect_roster";
import { ValidateLedger } from "./validate_ledger";
import { EnrichHeader } from "./enrich_header";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, DeclareCustoms, RotateConfig, BuildIndex, LoadCheckpoint, CollectRoster, ValidateLedger, EnrichHeader],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
