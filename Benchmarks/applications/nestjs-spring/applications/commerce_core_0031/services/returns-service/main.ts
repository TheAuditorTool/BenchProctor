import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RequestReturn } from "./return_request";
import { CollectReport } from "./collect_report";
import { SummarizeManifest } from "./summarize_manifest";
import { VerifyWindow } from "./verify_window";
import { ResolveReceipt } from "./resolve_receipt";
import { FormatThreshold } from "./format_threshold";
import { EnrichLedger } from "./enrich_ledger";
import { ExportWindow } from "./export_window";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RequestReturn, CollectReport, SummarizeManifest, VerifyWindow, ResolveReceipt, FormatThreshold, EnrichLedger, ExportWindow],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
