import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { RunReconciliation } from "./reconcile_batch";
import { AuditDigest } from "./audit_digest";
import { VerifySummary } from "./verify_summary";
import { ExportReceipt } from "./export_receipt";
import { FetchBatch } from "./fetch_batch";
import { PublishReceipt } from "./publish_receipt";
import { FetchMandate } from "./fetch_mandate";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RunReconciliation, AuditDigest, VerifySummary, ExportReceipt, FetchBatch, PublishReceipt, FetchMandate],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
