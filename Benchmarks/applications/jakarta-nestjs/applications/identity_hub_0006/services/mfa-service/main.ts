import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { VerifyMfa } from "./mfa_verify";
import { AuditLedger } from "./audit_ledger";
import { SummarizeBatch } from "./summarize_batch";
import { ReconcilePolicy } from "./reconcile_policy";
import { CollectCheckpoint } from "./collect_checkpoint";
import { ArchiveToken } from "./archive_token";
import { MergeRecord } from "./merge_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, VerifyMfa, AuditLedger, SummarizeBatch, ReconcilePolicy, CollectCheckpoint, ArchiveToken, MergeRecord],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
