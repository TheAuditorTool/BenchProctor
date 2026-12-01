import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { StreamActivity } from "./activity_stream";
import { AuditReport } from "./audit_report";
import { CompactRecord } from "./compact_record";
import { NormalizePolicy } from "./normalize_policy";
import { RotateRecord } from "./rotate_record";
import { LoadLedger } from "./load_ledger";
import { ReconcileThreshold } from "./reconcile_threshold";
import { FormatMembership } from "./format_membership";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StreamActivity, AuditReport, CompactRecord, NormalizePolicy, RotateRecord, LoadLedger, ReconcileThreshold, FormatMembership],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
