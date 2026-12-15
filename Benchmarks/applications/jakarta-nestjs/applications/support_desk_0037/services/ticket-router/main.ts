import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RouteTicket } from "./ticket_route";
import { SummarizeThreshold } from "./summarize_threshold";
import { MergeReport } from "./merge_report";
import { FormatProfile } from "./format_profile";
import { ValidateDigest } from "./validate_digest";
import { SummarizeConfig } from "./summarize_config";
import { ReconcileManifest } from "./reconcile_manifest";
import { ExportEscalation } from "./export_escalation";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RouteTicket, SummarizeThreshold, MergeReport, FormatProfile, ValidateDigest, SummarizeConfig, ReconcileManifest, ExportEscalation],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
