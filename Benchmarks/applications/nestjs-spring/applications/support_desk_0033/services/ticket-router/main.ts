import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { RouteTicket } from "./ticket_route";
import { CompactCheckpoint } from "./compact_checkpoint";
import { ResolveRoster } from "./resolve_roster";
import { MergeMacro } from "./merge_macro";
import { AuditRoster } from "./audit_roster";
import { NormalizeConfig } from "./normalize_config";
import { ArchiveReceipt } from "./archive_receipt";
import { SummarizeLedger } from "./summarize_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RouteTicket, CompactCheckpoint, ResolveRoster, MergeMacro, AuditRoster, NormalizeConfig, ArchiveReceipt, SummarizeLedger],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
