import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { UploadAsset } from "./asset_upload";
import { CompactSchedule } from "./compact_schedule";
import { CollectLedger } from "./collect_ledger";
import { LoadSnapshot } from "./load_snapshot";
import { CompactRecord } from "./compact_record";
import { CollectHeader } from "./collect_header";
import { MergeReceipt } from "./merge_receipt";
import { VerifyReceipt } from "./verify_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, UploadAsset, CompactSchedule, CollectLedger, LoadSnapshot, CompactRecord, CollectHeader, MergeReceipt, VerifyReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
