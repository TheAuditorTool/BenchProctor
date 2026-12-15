import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { RenderThumbnail } from "./thumbnail_render";
import { LoadLedger } from "./load_ledger";
import { AnnotateCheckpoint } from "./annotate_checkpoint";
import { SummarizeSnapshot } from "./summarize_snapshot";
import { PublishSnapshot } from "./publish_snapshot";
import { AnnotateRecord } from "./annotate_record";
import { ArchivePolicy } from "./archive_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RenderThumbnail, LoadLedger, AnnotateCheckpoint, SummarizeSnapshot, PublishSnapshot, AnnotateRecord, ArchivePolicy],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
