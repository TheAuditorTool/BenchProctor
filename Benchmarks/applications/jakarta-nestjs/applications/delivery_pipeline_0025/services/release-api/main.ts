import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { CutRelease } from "./release_cut";
import { RenderSchedule } from "./render_schedule";
import { BuildApproval } from "./build_approval";
import { CompactBatch } from "./compact_batch";
import { BuildProfile } from "./build_profile";
import { LoadLedger } from "./load_ledger";
import { FetchLedger } from "./fetch_ledger";
import { FetchCanary } from "./fetch_canary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CutRelease, RenderSchedule, BuildApproval, CompactBatch, BuildProfile, LoadLedger, FetchLedger, FetchCanary],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
