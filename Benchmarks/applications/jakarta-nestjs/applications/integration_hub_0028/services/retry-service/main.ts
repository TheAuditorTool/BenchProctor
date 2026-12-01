import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { QueueRetry } from "./retry_queue";
import { CompactDigest } from "./compact_digest";
import { PruneReceipt } from "./prune_receipt";
import { BuildRecord } from "./build_record";
import { ArchiveReport } from "./archive_report";
import { ResolveBatch } from "./resolve_batch";
import { ArchiveWindow } from "./archive_window";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, QueueRetry, CompactDigest, PruneReceipt, BuildRecord, ArchiveReport, ResolveBatch, ArchiveWindow],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
