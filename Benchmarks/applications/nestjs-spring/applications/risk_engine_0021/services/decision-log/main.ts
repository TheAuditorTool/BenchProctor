import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { RecordDecision } from "./decision_record";
import { VerifySummary } from "./verify_summary";
import { NormalizeCase } from "./normalize_case";
import { MergeRoster } from "./merge_roster";
import { AnnotateDecision } from "./annotate_decision";
import { FetchConfig } from "./fetch_config";
import { SummarizeDecision } from "./summarize_decision";
import { AuditRule } from "./audit_rule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RecordDecision, VerifySummary, NormalizeCase, MergeRoster, AnnotateDecision, FetchConfig, SummarizeDecision, AuditRule],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
