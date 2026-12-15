import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { SchedulePublication } from "./publish_schedule";
import { NormalizeArticle } from "./normalize_article";
import { CompactManifest } from "./compact_manifest";
import { ResolveRecord } from "./resolve_record";
import { NormalizeThreshold } from "./normalize_threshold";
import { SummarizeBatch } from "./summarize_batch";
import { FormatIndex } from "./format_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SchedulePublication, NormalizeArticle, CompactManifest, ResolveRecord, NormalizeThreshold, SummarizeBatch, FormatIndex],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
