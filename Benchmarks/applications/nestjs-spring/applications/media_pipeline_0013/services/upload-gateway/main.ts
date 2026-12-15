import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { UploadAsset } from "./asset_upload";
import { LoadBundle } from "./load_bundle";
import { FormatSummary } from "./format_summary";
import { FormatCaption } from "./format_caption";
import { ExportDigest } from "./export_digest";
import { CollectWindow } from "./collect_window";
import { PruneBundle } from "./prune_bundle";
import { ReconcileHeader } from "./reconcile_header";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, UploadAsset, LoadBundle, FormatSummary, FormatCaption, ExportDigest, CollectWindow, PruneBundle, ReconcileHeader],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
