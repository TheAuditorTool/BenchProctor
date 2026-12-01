import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { RenderThumbnail } from "./thumbnail_render";
import { CompactSnapshot } from "./compact_snapshot";
import { FormatRecord } from "./format_record";
import { LoadWindow } from "./load_window";
import { ReconcileReport } from "./reconcile_report";
import { ExportWindow } from "./export_window";
import { PublishStream } from "./publish_stream";
import { PublishHeader } from "./publish_header";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RenderThumbnail, CompactSnapshot, FormatRecord, LoadWindow, ReconcileReport, ExportWindow, PublishStream, PublishHeader],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
