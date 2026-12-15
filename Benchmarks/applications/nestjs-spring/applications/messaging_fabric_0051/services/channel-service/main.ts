import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { ProvisionChannel } from "./channel_provision";
import { RotateSnapshot } from "./rotate_snapshot";
import { SummarizeThreshold } from "./summarize_threshold";
import { FetchBundle } from "./fetch_bundle";
import { SummarizeRecord } from "./summarize_record";
import { EnrichHeader } from "./enrich_header";
import { AnnotateLedger } from "./annotate_ledger";
import { FetchSchedule } from "./fetch_schedule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ProvisionChannel, RotateSnapshot, SummarizeThreshold, FetchBundle, SummarizeRecord, EnrichHeader, AnnotateLedger, FetchSchedule],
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
