import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { CapturePayment } from "./payment_capture";
import { FetchSnapshot } from "./fetch_snapshot";
import { AuditInvoice } from "./audit_invoice";
import { CompactBundle } from "./compact_bundle";
import { MergeSchedule } from "./merge_schedule";
import { CompactInvoice } from "./compact_invoice";
import { CollectLedger } from "./collect_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CapturePayment, FetchSnapshot, AuditInvoice, CompactBundle, MergeSchedule, CompactInvoice, CollectLedger],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
