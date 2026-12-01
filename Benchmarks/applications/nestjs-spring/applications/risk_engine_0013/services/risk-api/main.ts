import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { ScoreRisk } from "./risk_score";
import { AnnotateThreshold } from "./annotate_threshold";
import { LoadCheckpoint } from "./load_checkpoint";
import { FormatSummary } from "./format_summary";
import { VerifyHeader } from "./verify_header";
import { PublishWindow } from "./publish_window";
import { AnnotateCase } from "./annotate_case";
import { SummarizeReport } from "./summarize_report";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ScoreRisk, AnnotateThreshold, LoadCheckpoint, FormatSummary, VerifyHeader, PublishWindow, AnnotateCase, SummarizeReport],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
