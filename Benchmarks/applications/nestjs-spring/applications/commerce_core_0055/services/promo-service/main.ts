import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { ApplyPromo } from "./promo_apply";
import { ExportOrder } from "./export_order";
import { FetchRecord } from "./fetch_record";
import { ValidateSnapshot } from "./validate_snapshot";
import { SummarizeIndex } from "./summarize_index";
import { FormatReceipt } from "./format_receipt";
import { LoadOrder } from "./load_order";
import { PruneLedger } from "./prune_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ApplyPromo, ExportOrder, FetchRecord, ValidateSnapshot, SummarizeIndex, FormatReceipt, LoadOrder, PruneLedger],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
