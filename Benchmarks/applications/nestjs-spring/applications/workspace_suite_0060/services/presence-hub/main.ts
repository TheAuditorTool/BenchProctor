import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { TrackPresence } from "./presence_track";
import { FetchIndex } from "./fetch_index";
import { CollectThreshold } from "./collect_threshold";
import { MergeMembership } from "./merge_membership";
import { CompactProfile } from "./compact_profile";
import { MergeBatch } from "./merge_batch";
import { CompactPolicy } from "./compact_policy";
import { PublishSchedule } from "./publish_schedule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, TrackPresence, FetchIndex, CollectThreshold, MergeMembership, CompactProfile, MergeBatch, CompactPolicy, PublishSchedule],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
