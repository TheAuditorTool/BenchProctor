import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { StoreArchive } from "./archive_store";
import { PruneCheckpoint } from "./prune_checkpoint";
import { PublishWindow } from "./publish_window";
import { NormalizeReport } from "./normalize_report";
import { VerifyRoster } from "./verify_roster";
import { EnrichIndex } from "./enrich_index";
import { FetchBatch } from "./fetch_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StoreArchive, PruneCheckpoint, PublishWindow, NormalizeReport, VerifyRoster, EnrichIndex, FetchBatch],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
