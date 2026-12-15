import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { ValidateAddress } from "./address_validate";
import { ResolveSchedule } from "./resolve_schedule";
import { ReconcileSummary } from "./reconcile_summary";
import { ResolveBatch } from "./resolve_batch";
import { ResolveLedger } from "./resolve_ledger";
import { AuditConfig } from "./audit_config";
import { ResolveCarrier } from "./resolve_carrier";
import { MergeRoster } from "./merge_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ValidateAddress, ResolveSchedule, ReconcileSummary, ResolveBatch, ResolveLedger, AuditConfig, ResolveCarrier, MergeRoster],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
