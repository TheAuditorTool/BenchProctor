import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { CheckSla } from "./sla_check";
import { EnrichRoster } from "./enrich_roster";
import { NormalizeDigest } from "./normalize_digest";
import { FormatEscalation } from "./format_escalation";
import { VerifyRoster } from "./verify_roster";
import { ValidateSchedule } from "./validate_schedule";
import { ReconcileMacro } from "./reconcile_macro";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CheckSla, EnrichRoster, NormalizeDigest, FormatEscalation, VerifyRoster, ValidateSchedule, ReconcileMacro],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
