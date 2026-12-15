import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { PostLedgerEntry } from "./ledger_post";
import { CollectThreshold } from "./collect_threshold";
import { ArchiveDigest } from "./archive_digest";
import { ExportRecord } from "./export_record";
import { SummarizeIndex } from "./summarize_index";
import { MergeDunning } from "./merge_dunning";
import { RenderInvoice } from "./render_invoice";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PostLedgerEntry, CollectThreshold, ArchiveDigest, ExportRecord, SummarizeIndex, MergeDunning, RenderInvoice],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
