import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { LookupOrder } from "./order_lookup";
import { RotateReceipt } from "./rotate_receipt";
import { AuditDigest } from "./audit_digest";
import { ExportProfile } from "./export_profile";
import { AnnotatePromotion } from "./annotate_promotion";
import { SummarizeProfile } from "./summarize_profile";
import { MergeManifest } from "./merge_manifest";
import { LoadRecord } from "./load_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, LookupOrder, RotateReceipt, AuditDigest, ExportProfile, AnnotatePromotion, SummarizeProfile, MergeManifest, LoadRecord],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
