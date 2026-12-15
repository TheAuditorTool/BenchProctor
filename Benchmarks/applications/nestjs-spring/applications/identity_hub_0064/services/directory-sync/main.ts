import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { SyncDirectory } from "./directory_sync";
import { ArchiveSchedule } from "./archive_schedule";
import { LoadDigest } from "./load_digest";
import { FormatDevice } from "./format_device";
import { CollectWindow } from "./collect_window";
import { VerifyToken } from "./verify_token";
import { FormatCheckpoint } from "./format_checkpoint";
import { FormatLedger } from "./format_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SyncDirectory, ArchiveSchedule, LoadDigest, FormatDevice, CollectWindow, VerifyToken, FormatCheckpoint, FormatLedger],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
