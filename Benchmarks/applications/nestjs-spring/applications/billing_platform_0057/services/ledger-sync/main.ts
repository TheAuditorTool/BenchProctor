import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { PostLedgerEntry } from "./ledger_post";
import { ExportRecord } from "./export_record";
import { ReconcileInvoice } from "./reconcile_invoice";
import { MergeLedger } from "./merge_ledger";
import { FormatRecord } from "./format_record";
import { VerifyWindow } from "./verify_window";
import { VerifyCharge } from "./verify_charge";
import { ResolveRoster } from "./resolve_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PostLedgerEntry, ExportRecord, ReconcileInvoice, MergeLedger, FormatRecord, VerifyWindow, VerifyCharge, ResolveRoster],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
