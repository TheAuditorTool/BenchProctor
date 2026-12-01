import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { SyncWarehouse } from "./warehouse_sync";
import { ReconcilePolicy } from "./reconcile_policy";
import { VerifyHeader } from "./verify_header";
import { SummarizeLedger } from "./summarize_ledger";
import { SummarizeBundle } from "./summarize_bundle";
import { ValidateRoster } from "./validate_roster";
import { ReconcileSchedule } from "./reconcile_schedule";
import { ReconcileAllocation } from "./reconcile_allocation";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SyncWarehouse, ReconcilePolicy, VerifyHeader, SummarizeLedger, SummarizeBundle, ValidateRoster, ReconcileSchedule, ReconcileAllocation],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
