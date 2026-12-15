import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { StoreAttachment } from "./attachment_store";
import { ArchiveIndex } from "./archive_index";
import { FetchProfile } from "./fetch_profile";
import { ValidateBundle } from "./validate_bundle";
import { RotateBatch } from "./rotate_batch";
import { PrunePolicy } from "./prune_policy";
import { PublishSchedule } from "./publish_schedule";
import { ValidateCheckpoint } from "./validate_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StoreAttachment, ArchiveIndex, FetchProfile, ValidateBundle, RotateBatch, PrunePolicy, PublishSchedule, ValidateCheckpoint],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
