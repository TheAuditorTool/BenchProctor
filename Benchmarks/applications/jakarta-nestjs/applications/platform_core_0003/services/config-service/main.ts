import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { RolloutConfig } from "./config_rollout";
import { FormatPolicy } from "./format_policy";
import { ReconcileLedger } from "./reconcile_ledger";
import { FormatHeader } from "./format_header";
import { BuildCheckpoint } from "./build_checkpoint";
import { CompactFlag } from "./compact_flag";
import { ArchiveBatch } from "./archive_batch";
import { RotateWindow } from "./rotate_window";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RolloutConfig, FormatPolicy, ReconcileLedger, FormatHeader, BuildCheckpoint, CompactFlag, ArchiveBatch, RotateWindow],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
