import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { SendDunningNotice } from "./dunning_notice";
import { RotateReceipt } from "./rotate_receipt";
import { RotateWindow } from "./rotate_window";
import { ExportHeader } from "./export_header";
import { SummarizeDigest } from "./summarize_digest";
import { NormalizeRecord } from "./normalize_record";
import { RotateBundle } from "./rotate_bundle";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SendDunningNotice, RotateReceipt, RotateWindow, ExportHeader, SummarizeDigest, NormalizeRecord, RotateBundle],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
