import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { ManageSubscription } from "./subscription_manage";
import { PruneDelivery } from "./prune_delivery";
import { ArchiveDelivery } from "./archive_delivery";
import { MergePolicy } from "./merge_policy";
import { NormalizeHeader } from "./normalize_header";
import { FormatLedger } from "./format_ledger";
import { MergeReceipt } from "./merge_receipt";
import { AuditDelivery } from "./audit_delivery";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ManageSubscription, PruneDelivery, ArchiveDelivery, MergePolicy, NormalizeHeader, FormatLedger, MergeReceipt, AuditDelivery],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
