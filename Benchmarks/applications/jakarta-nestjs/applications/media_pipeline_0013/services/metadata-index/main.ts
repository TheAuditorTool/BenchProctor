import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { IndexMetadata } from "./metadata_index";
import { FormatHeader } from "./format_header";
import { FetchStream } from "./fetch_stream";
import { ExportRecord } from "./export_record";
import { FetchPolicy } from "./fetch_policy";
import { ValidateReport } from "./validate_report";
import { CollectSchedule } from "./collect_schedule";
import { SummarizeReceipt } from "./summarize_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, IndexMetadata, FormatHeader, FetchStream, ExportRecord, FetchPolicy, ValidateReport, CollectSchedule, SummarizeReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
