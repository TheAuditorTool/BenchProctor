import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { SchedulePublication } from "./publish_schedule";
import { MergeRoster } from "./merge_roster";
import { RenderReceipt } from "./render_receipt";
import { EnrichThreshold } from "./enrich_threshold";
import { CollectPolicy } from "./collect_policy";
import { FormatBatch } from "./format_batch";
import { RenderCheckpoint } from "./render_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SchedulePublication, MergeRoster, RenderReceipt, EnrichThreshold, CollectPolicy, FormatBatch, RenderCheckpoint],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
