import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { ApplyModel } from "./model_apply";
import { CollectSchedule } from "./collect_schedule";
import { FormatSummary } from "./format_summary";
import { VerifyHeader } from "./verify_header";
import { PublishWindow } from "./publish_window";
import { AnnotateCase } from "./annotate_case";
import { SummarizeReport } from "./summarize_report";
import { AnnotateIndex } from "./annotate_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ApplyModel, CollectSchedule, FormatSummary, VerifyHeader, PublishWindow, AnnotateCase, SummarizeReport, AnnotateIndex],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
