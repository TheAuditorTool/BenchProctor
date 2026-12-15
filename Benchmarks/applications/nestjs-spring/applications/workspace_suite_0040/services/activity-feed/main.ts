import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { StreamActivity } from "./activity_stream";
import { MergeSnapshot } from "./merge_snapshot";
import { FormatSchedule } from "./format_schedule";
import { BuildConfig } from "./build_config";
import { AnnotateRecord } from "./annotate_record";
import { ExportProfile } from "./export_profile";
import { VerifyReceipt } from "./verify_receipt";
import { AnnotateBatch } from "./annotate_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StreamActivity, MergeSnapshot, FormatSchedule, BuildConfig, AnnotateRecord, ExportProfile, VerifyReceipt, AnnotateBatch],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
