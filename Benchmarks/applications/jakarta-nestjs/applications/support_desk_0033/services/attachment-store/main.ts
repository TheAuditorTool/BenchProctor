import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { StoreAttachment } from "./attachment_store";
import { FormatLedger } from "./format_ledger";
import { FormatBundle } from "./format_bundle";
import { CollectPolicy } from "./collect_policy";
import { ArchiveLedger } from "./archive_ledger";
import { CollectHeader } from "./collect_header";
import { AnnotateHeader } from "./annotate_header";
import { ArchiveDigest } from "./archive_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StoreAttachment, FormatLedger, FormatBundle, CollectPolicy, ArchiveLedger, CollectHeader, AnnotateHeader, ArchiveDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
