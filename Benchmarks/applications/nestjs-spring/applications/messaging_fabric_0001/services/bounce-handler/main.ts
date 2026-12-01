import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { RecordBounce } from "./bounce_record";
import { ResolveRoster } from "./resolve_roster";
import { ExportReceipt } from "./export_receipt";
import { CollectProfile } from "./collect_profile";
import { MergeChannel } from "./merge_channel";
import { ReconcileWindow } from "./reconcile_window";
import { ValidateWindow } from "./validate_window";
import { CompactReceipt } from "./compact_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RecordBounce, ResolveRoster, ExportReceipt, CollectProfile, MergeChannel, ReconcileWindow, ValidateWindow, CompactReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
