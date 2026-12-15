import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { SchedulePublication } from "./publish_schedule";
import { PublishConfig } from "./publish_config";
import { PublishDigest } from "./publish_digest";
import { VerifyReport } from "./verify_report";
import { ExportArticle } from "./export_article";
import { MergeHeader } from "./merge_header";
import { PublishArticle } from "./publish_article";
import { PruneBatch } from "./prune_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SchedulePublication, PublishConfig, PublishDigest, VerifyReport, ExportArticle, MergeHeader, PublishArticle, PruneBatch],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
