import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { SendSurvey } from "./survey_send";
import { CollectConfig } from "./collect_config";
import { MergeReport } from "./merge_report";
import { ExportRecord } from "./export_record";
import { CollectTicket } from "./collect_ticket";
import { EnrichEscalation } from "./enrich_escalation";
import { FormatReport } from "./format_report";
import { EnrichTicket } from "./enrich_ticket";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SendSurvey, CollectConfig, MergeReport, ExportRecord, CollectTicket, EnrichEscalation, FormatReport, EnrichTicket],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
